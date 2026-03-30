import { NextRequest, NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import prisma from "@/lib/db";
import { registerSchema } from "@/lib/validators";
import { slugify } from "@/lib/utils";
import { sendWelcomeEmail } from "@/lib/email";
import { rateLimitedResponse } from "@/lib/security";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const validated = registerSchema.parse(body);

    // Check if user exists
    const existingUser = await prisma.user.findUnique({
      where: { email: validated.email },
    });

    if (existingUser) {
      return NextResponse.json(
        { success: false, message: "An account with this email already exists" },
        { status: 409 }
      );
    }

    // Hash password
    const passwordHash = await bcrypt.hash(validated.password, 12);

    // Create organization if provided
    let organizationId: string | undefined;

    if (validated.organizationName) {
      const org = await prisma.organization.create({
        data: {
          name: validated.organizationName,
          slug: slugify(validated.organizationName) + "-" + Date.now().toString(36),
        },
      });
      organizationId = org.id;
    }

    // Create user
    const user = await prisma.user.create({
      data: {
        name: validated.name,
        email: validated.email,
        passwordHash,
        role: organizationId ? "ADMIN" : "CLIENT",
        organizationId: organizationId || null,
      },
    });

    // Send welcome email (non-blocking)
    sendWelcomeEmail(user.email, user.name || "there")
      .catch((err) => console.error("Welcome email failed:", err));

    return NextResponse.json(
      {
        success: true,
        message: "Account created successfully",
        user: { id: user.id, email: user.email, name: user.name },
      },
      { status: 201 }
    );
  } catch (error: any) {
    if (error.name === "ZodError") {
      return NextResponse.json(
        { success: false, errors: error.errors },
        { status: 400 }
      );
    }
    console.error("Registration error:", error);
    return NextResponse.json(
      { success: false, message: "Registration failed. Please try again." },
      { status: 500 }
    );
  }
}

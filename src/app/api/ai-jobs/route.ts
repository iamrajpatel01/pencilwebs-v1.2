import { NextRequest, NextResponse } from "next/server";
import prisma from "@/lib/db";
import { auth } from "@/lib/auth";
import { processAIJob, type AIJobConfig } from "@/lib/ai-engine";

// GET /api/ai-jobs — list AI jobs for the user's organization
export async function GET(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = session.user as any;
    const where: any = {};

    if (user.organizationId) {
      where.organizationId = user.organizationId;
    }

    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");
    if (status && status !== "ALL") where.status = status;

    const jobs = await prisma.aIJob.findMany({
      where,
      include: {
        user: { select: { id: true, name: true, email: true } },
      },
      orderBy: { createdAt: "desc" },
      take: 50,
    });

    return NextResponse.json({ success: true, data: jobs });
  } catch (error) {
    console.error("AI Jobs list error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

// POST /api/ai-jobs — submit a new AI job
export async function POST(request: NextRequest) {
  try {
    const session = await auth();
    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const user = session.user as any;
    const body = await request.json();
    const { type, prompt, model, maxTokens } = body;

    if (!type || !prompt) {
      return NextResponse.json({ error: "type and prompt are required" }, { status: 400 });
    }

    // Create job record
    const job = await prisma.aIJob.create({
      data: {
        type,
        prompt,
        status: "PROCESSING",
        userId: user.id,
        organizationId: user.organizationId || null,
      },
    });

    // Process the job (in production, queue with BullMQ)
    const config: AIJobConfig = { type, prompt, model, maxTokens };

    // Process asynchronously
    processAIJob(config)
      .then(async (result) => {
        await prisma.aIJob.update({
          where: { id: job.id },
          data: {
            status: result.success ? "COMPLETED" : "FAILED",
            result: JSON.stringify(result),
            completedAt: new Date(),
          },
        });
      })
      .catch(async (error) => {
        await prisma.aIJob.update({
          where: { id: job.id },
          data: {
            status: "FAILED",
            result: JSON.stringify({ error: error.message }),
            completedAt: new Date(),
          },
        });
      });

    return NextResponse.json(
      { success: true, data: { id: job.id, status: "PROCESSING" } },
      { status: 201 }
    );
  } catch (error) {
    console.error("AI Job creation error:", error);
    return NextResponse.json({ error: "Internal server error" }, { status: 500 });
  }
}

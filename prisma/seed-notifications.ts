const { PrismaClient } = require("@prisma/client");

const prisma = new PrismaClient();

async function runNotificationSeed() {
  const admin = await prisma.user.findFirst({ where: { role: 'ADMIN' }});
  if (!admin) return;

  await prisma.notification.createMany({
    data: [
      {
        userId: admin.id,
        title: "Welcome to PencilWebs",
        message: "Your dedicated agency workspace is now ready.",
        type: "system",
        read: false,
      },
      {
        userId: admin.id,
        title: "New Lead Generated",
        message: "Sarah from TechCorp submitted a contact inquiry.",
        type: "lead",
        read: false,
        link: "/dashboard/admin"
      },
      {
        userId: admin.id,
        title: "Invoice INV-2024-001 Paid",
        message: "Payment of $5,000 received for Website Redesign.",
        type: "billing",
        read: true,
        link: "/dashboard/invoices"
      }
    ]
  });
  console.log("Seeded notifications");
}

runNotificationSeed().catch(console.error).finally(() => prisma.$disconnect());

export {};

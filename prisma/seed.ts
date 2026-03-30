// prisma/seed.ts
const { PrismaClient } = require('@prisma/client');
const bcrypt = require('bcryptjs');

const prisma = new PrismaClient();

async function main() {
  console.log('Seeding database...');
  
  // 1. Create Organization
  const org = await prisma.organization.upsert({
    where: { slug: 'acme-corp' },
    update: {},
    create: {
      name: 'Acme Corp',
      slug: 'acme-corp',
    },
  });
  console.log(`Created organization: ${org.name}`);

  // 2. Create Users
  const passwordHash = await bcrypt.hash('password123', 12);
  
  const admin = await prisma.user.upsert({
    where: { email: 'admin@acmecorp.com' },
    update: {},
    create: {
      email: 'admin@acmecorp.com',
      name: 'Admin User',
      passwordHash,
      role: 'ADMIN',
      organizationId: org.id,
    },
  });

  const client = await prisma.user.upsert({
    where: { email: 'client@example.com' },
    update: {},
    create: {
      email: 'client@example.com',
      name: 'Client User',
      passwordHash,
      role: 'CLIENT',
      organizationId: org.id,
    },
  });
  console.log('Created users: admin@acmecorp.com, client@example.com (password123)');

  // 3. Create Projects
  const project1 = await prisma.project.create({
    data: {
      name: 'Website Redesign',
      description: 'Modernizing the corporate website with Next.js',
      status: 'ACTIVE',
      organizationId: org.id,
    },
  });

  const project2 = await prisma.project.create({
    data: {
      name: 'Mobile App MVP',
      description: 'React Native app for customer portal',
      status: 'PLANNING',
      organizationId: org.id,
    },
  });
  console.log(`Created projects: ${project1.name}, ${project2.name}`);

  // 4. Create Tasks
  await prisma.task.createMany({
    data: [
      {
        title: 'Design Wireframes',
        description: 'Create low-fidelity wireframes for the new website.',
        status: 'TODO',
        priority: 'HIGH',
        projectId: project1.id,
        assigneeId: admin.id,
      },
      {
        title: 'Setup Navigation',
        description: 'Implement responsive navbar and footer.',
        status: 'IN_PROGRESS',
        priority: 'MEDIUM',
        projectId: project1.id,
        assigneeId: admin.id,
      },
      {
        title: 'User Testing',
        description: 'Test the beta release with 5 users.',
        status: 'TODO',
        priority: 'MEDIUM',
        projectId: project2.id,
        assigneeId: client.id,
      },
    ],
  });
  console.log('Created tasks');

  // 5. Create Invoices
  await prisma.invoice.create({
    data: {
      number: 'INV-2024-001',
      amount: 5000.0,
      status: 'PAID',
      dueDate: new Date(Date.now() + 30 * 24 * 60 * 60 * 1000), // +30 days
      organizationId: org.id,
      projectId: project1.id,
    },
  });

  await prisma.invoice.create({
    data: {
      number: 'INV-2024-002',
      amount: 2500.0,
      status: 'DRAFT',
      dueDate: new Date(Date.now() + 15 * 24 * 60 * 60 * 1000), // +15 days
      organizationId: org.id,
      projectId: project2.id,
    },
  });
  console.log('Created invoices');

  console.log('Database seeding completed successfully!');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

export {};

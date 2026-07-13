import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
  // ==========================
  // ROLES
  // ==========================
  await prisma.role.upsert({
    where: { name: "accountant" },
    update: {},
    create: { name: "accountant" },
  });
  await prisma.role.upsert({
    where: { name: "admin" },
    update: {},
    create: { name: "admin" },
  });
  await prisma.role.upsert({
    where: { name: "super_admin" },
    update: {},
    create: { name: "super_admin" },
  });
  console.log(" Roles seeded");

  // ==========================
  // INCOME CATEGORIES (Section 7.4)
  // ==========================
  const incomeCount = await prisma.incomeCategory.count();
  if (incomeCount === 0) {
    await prisma.incomeCategory.createMany({
      data: [
        {
          name: "Software Development",
          description:
            "Custom software and web application development revenue.",
        },
        {
          name: "Website Development",
          description: "Static and dynamic website development projects.",
        },
        {
          name: "Mobile App Development",
          description: "iOS and Android application development.",
        },
        {
          name: "ERP Development",
          description: "Enterprise resource planning system development.",
        },
        {
          name: "Government Project",
          description: "Projects contracted with government entities.",
        },
        {
          name: "School Training",
          description: "IT training programs delivered to school students.",
        },
        {
          name: "College Training",
          description: "IT training programs delivered to college students.",
        },
        {
          name: "Corporate Training",
          description: "IT training delivered to corporate organizations.",
        },
        {
          name: "Online Class",
          description: "Online / remote training sessions.",
        },
        {
          name: "Physical Class",
          description: "In-person classroom training sessions.",
        },
        {
          name: "Consultancy",
          description: "IT consultancy and advisory services.",
        },
        {
          name: "AMC / Maintenance",
          description: "Annual maintenance contracts and support retainers.",
        },
        {
          name: "Hosting Services",
          description: "Web hosting service revenue.",
        },
        {
          name: "Domain Services",
          description: "Domain registration and renewal revenue.",
        },
        {
          name: "Other",
          description: "Income that does not fit other categories.",
        },
      ],
    });
    console.log("Income categories seeded");
  } else {
    console.log("⏭Income categories already exist, skipping");
  }

  // ==========================
  // EXPENSE CATEGORIES (Section 8.3)
  // ==========================
  const expenseCount = await prisma.expenseCategory.count();
  if (expenseCount === 0) {
    await prisma.expenseCategory.createMany({
      data: [
        {
          groupName: "Employee",
          name: "Salary",
          description: "Monthly salary payments to full-time employees.",
        },
        {
          groupName: "Employee",
          name: "Bonus",
          description: "Performance or festival bonuses.",
        },
        {
          groupName: "Employee",
          name: "Allowance",
          description: "Transport, meal, or other allowances.",
        },
        {
          groupName: "Employee",
          name: "Freelancer Payment",
          description: "Payments to freelance contractors.",
        },
        {
          groupName: "Office",
          name: "Rent",
          description: "Office space rental payments.",
        },
        {
          groupName: "Office",
          name: "Electricity",
          description: "Electricity utility bills.",
        },
        {
          groupName: "Office",
          name: "Water",
          description: "Water utility bills.",
        },
        {
          groupName: "Office",
          name: "Internet",
          description: "Internet/broadband subscription.",
        },
        {
          groupName: "Office",
          name: "Stationery",
          description: "Paper, pens, and general stationery.",
        },
        {
          groupName: "Office",
          name: "Office Supplies",
          description: "General office consumables.",
        },
        {
          groupName: "Office",
          name: "Furniture",
          description: "Office furniture purchases.",
        },
        {
          groupName: "Office",
          name: "Maintenance",
          description: "Office repairs and maintenance.",
        },
        {
          groupName: "Office",
          name: "Cleaning",
          description: "Cleaning services and supplies.",
        },
        {
          groupName: "IT",
          name: "Server",
          description: "Physical or cloud server costs.",
        },
        {
          groupName: "IT",
          name: "Hosting",
          description: "Web/app hosting subscriptions.",
        },
        {
          groupName: "IT",
          name: "Domain",
          description: "Domain registration and renewals.",
        },
        {
          groupName: "IT",
          name: "SSL",
          description: "SSL certificate purchases.",
        },
        {
          groupName: "IT",
          name: "Software Subscription",
          description: "SaaS tool subscriptions (e.g., Figma, Notion).",
        },
        {
          groupName: "IT",
          name: "API Charges",
          description: "Third-party API usage fees.",
        },
        {
          groupName: "Marketing",
          name: "Facebook Ads",
          description: "Meta/Facebook advertising spend.",
        },
        {
          groupName: "Marketing",
          name: "Google Ads",
          description: "Google advertising spend.",
        },
        {
          groupName: "Marketing",
          name: "Printing",
          description: "Banners, brochures, printed materials.",
        },
        {
          groupName: "Marketing",
          name: "Events",
          description: "Event sponsorships and participation costs.",
        },
        {
          groupName: "Travel",
          name: "Fuel",
          description: "Fuel for company vehicles.",
        },
        {
          groupName: "Travel",
          name: "Travel",
          description: "Bus, flight, or taxi travel costs.",
        },
        {
          groupName: "Travel",
          name: "Accommodation",
          description: "Hotel or lodging costs.",
        },
        {
          groupName: "Entertainment",
          name: "Team Celebration",
          description: "Team outing or party expenses.",
        },
        {
          groupName: "Entertainment",
          name: "Festival Celebration",
          description: "Dashain, Tihar, and other festival celebrations.",
        },
        {
          groupName: "Entertainment",
          name: "Office Lunch",
          description: "Team lunch or refreshments.",
        },
        {
          groupName: "Entertainment",
          name: "Gifts",
          description: "Client or employee gifts.",
        },
        {
          groupName: "Miscellaneous",
          name: "Taxes",
          description: "Government tax payments.",
        },
        {
          groupName: "Miscellaneous",
          name: "Bank Charges",
          description: "Bank service fees and transaction charges.",
        },
        {
          groupName: "Miscellaneous",
          name: "Miscellaneous",
          description: "Expenses that do not fit other categories.",
        },
      ],
    });
    console.log("Expense categories seeded");
  } else {
    console.log("Expense categories already exist, skipping");
  }

  // ==========================
  // INITIAL ACCOUNTANT USER
  // ==========================
  const bcrypt = require("bcrypt");
  const existingUser = await prisma.user.findUnique({
    where: { email: "accountant@digitalpathshala.com" },
  });

  if (!existingUser) {
    const passwordHash = await bcrypt.hash("accountantpassword", 12);
    const accountantRole = await prisma.role.findUnique({
      where: { name: "accountant" },
    });

    const user = await prisma.user.create({
      data: {
        fullName: "FMS Accountant",
        email: "accountant@digitalpathshala.com",
        passwordHash,
      },
    });

    await prisma.userRole.create({
      data: { userId: user.id, roleId: accountantRole!.id },
    });

    console.log(
      "✅ Accountant user seeded (email: accountant@digitalpathshala.com, password: ChangeMe123!)",
    );
  } else {
    console.log("⏭️  Accountant user already exists, skipping");
  }
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });

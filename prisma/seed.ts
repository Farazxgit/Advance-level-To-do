import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
    await prisma.task.deleteMany()

    await prisma.task.createMany({
        data:[
            {
                title: "Fix login bug",
        status: "todo",
        priority: "high",
        esthours: 3,
      },
      {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
      {
        title: "Write API documentation",
        status: "done",
        priority: "low",
        esthours: 2,
      },
      {
        title: "Optimize image loading",
        status: "todo",
        priority: "medium",
        esthours: 4,
      },
      {
        title: "Update README file",
        status: "in-progress",
        priority: "low",
        esthours: 1,
      },
      {
        title: "Implement user authentication",
        status: "todo",
        priority: "high",
        esthours: 8,
      },
      {
        title: "Fix mobile responsive issues",
        status: "in-progress",
        priority: "high",
        esthours: 6,
      },
      {
        title: "Add unit tests",
        status: "todo",
        priority: "medium",
        esthours: 10,
      },
      {
        title: "Refactor database queries",
        status: "done",
        priority: "low",
        esthours: 5,
      },
      {
        title: "Create onboarding tutorial",
        status: "todo",
        priority: "low",
        esthours: 7,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
       {
        title: "Add dark mode toggle",
        status: "in-progress",
        priority: "medium",
        esthours: 5,
      },
    ]
    
    })
    console.log("Database seeded with tasks!")
}
main()
    .catch((e)=>{
        console.error(e);
        process.exit(1);
    })
    .finally(async()=>{
        await prisma.$disconnect();
    });

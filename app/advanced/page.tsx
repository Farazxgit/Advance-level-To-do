import { prisma } from "@/lib/prisma";
import { columns } from "./components/columns";
import { DataTable } from "./components/data-table";

export default async function AdvancedPage() {
  
  const tasks = await prisma.task.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="container mx-auto py-10">
      <h1 className="text-3xl font-bold mb-6">Advanced Table</h1>
      
      <DataTable columns={columns} data={tasks as any} />
      
    </div>
  );
}
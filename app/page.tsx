import Image from "next/image";
import { prisma } from "../lib/prisma";
import Search from "./components/search-input";
import Statusfilter from "./components/status-filter";
import Priorityfilter from "./components/priority-filter";
import { Themetoggle } from "./components/themetoggle";
export default async function Home({
  searchParams,
}: {
  searchParams: Promise<{ search?: string, status?: string, priority?: string}>;  
}) {
  const params = await searchParams;  
  const search = params.search || "";
  const statusParam = params.status || "";
  const priority = params.priority || "";

  const statuses = statusParam ? statusParam.split(",") : [];
  const priorities = priority ? priority.split(",") : [];

  const tasks = await prisma.task.findMany({
    where:{
      AND :[
      search
      ? {
          title: {
            contains: search,
            mode: "insensitive",
          },
        }
      : {},
        statuses.length>0 ? 
        {
      
        status : {
          in : statuses,
        },
      }
    :{},
      priorities.length>0 ?{
        priority:{
          in : priorities
        }
      } : {},
    
      ],
    },
    orderBy: {
      createdAt: "desc",
    }
      
  });

  return (
    <>
      <div className="light">
        <h1 className="text-black font-bold text-lg text-center">Table</h1>
        <div className="flex gap-4">
        <Themetoggle />
        <Search /> 
        <Statusfilter />
        <Priorityfilter />
         </div>
        <p className="text-gray-600 text-sm p-4">
          {search ? `Found ${tasks.length} results for "${search}"` : `Showing ${tasks.length} tasks`}
        </p>

        <div className="">
          <table className="w-full ">
            <thead className="">
              <tr className="text-left font-medium text-gray-600">
                <th className="p-4">Task</th>
                <th className="p-4">Title</th>
                <th className="p-4">Status</th>
                <th className="p-4">Priority</th>
                <th className="p-4">Est.hours</th>
                <th className="p-4">CreatedAt</th>
              </tr>
            </thead>

            <tbody>
              {tasks.length === 0 ? (
                <tr>
                  <td colSpan={6} className="p-4 text-center text-gray-500">
                    No tasks found
                  </td>
                </tr>
              ) : (
                tasks.map((task) => (
                  <tr key={task.id} className="border-t">
                    <td className="p-4">{task.id}</td>
                    <td className="p-4">{task.title}</td>
                    <td className="p-4">{task.status}</td>
                    <td className="p-4">{task.priority}</td>
                    <td className="p-4">{task.esthours}</td>
                    <td className="p-4">
                      {new Date(task.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </>
  );
}
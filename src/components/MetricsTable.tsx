import { ProcessMetrics } from "@/lib/schedulers/types";

interface MetricsTableProps {
  metrics: ProcessMetrics[];
}

export default function MetricsTable({ metrics }: MetricsTableProps) {
  return (
    <div className="flex items-center justify-center w-full">
      <table className="table-fixed lg:w-200 p-20">
        <thead className="p-5">
          <tr>
            <th>Process ID</th>
            <th>Completion Time</th>
            <th>Turnaround Time</th>
            <th>Waiting Time</th>
          </tr>
        </thead>
        <tbody className="m-5 p-5 bg-amber-950">
          {metrics.map((p) => (
            <tr className="h-5 w-10" key={p.id}>
              <td className="p-5 items-center">{p.id}</td>
              <td>{p.completionTime}</td>
              <td>{p.turnaroundTime}</td>
              <td>{p.waitingTime}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

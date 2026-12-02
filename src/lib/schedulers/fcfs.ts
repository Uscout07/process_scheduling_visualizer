import { ProcessMetrics, Process, GanttBlock, ScheduleResult } from "./types";

export function fcfs(processes: Process[]): ScheduleResult {
  const sorted = [...processes].sort((a, b) => a.arrivalTime - b.arrivalTime);
  const ganttChart: GanttBlock[] = [];
  const metrics: ProcessMetrics[] = [];

  let currentTime = 0;
  let totalTurnaroundTime: number = 0;
  let totalWaitingTime: number = 0;

  for (const process of sorted) {
    if (currentTime < process.arrivalTime) {
      ganttChart.push({
        processId: "Idle",
        startTime: currentTime,
        endTime: process.arrivalTime,
      });
      currentTime = process.arrivalTime;
    }

    const startTime = currentTime;
    const completionTime = startTime + process.burstTime;

    ganttChart.push({
      processId: process.id,
      startTime,
      endTime: completionTime,
    });

    const turnaroundTime = completionTime - process.arrivalTime;
    const waitingTime = turnaroundTime - process.burstTime;

    metrics.push({
      id: process.id,
      completionTime,
      turnaroundTime,
      waitingTime,
    });

    totalTurnaroundTime += turnaroundTime;
    totalWaitingTime += waitingTime;

    currentTime = completionTime;
  }

  const count = sorted.length;
  const avgTurnaroundTime = totalTurnaroundTime / count;
  const avgWaitingTime = totalWaitingTime / count;

  return {
    ganttChart,
    metrics,
    avgTurnaroundTime: Number(avgTurnaroundTime.toFixed(2)),
    avgWaitingTime: Number(avgWaitingTime.toFixed(2)),
  };
}

import { Process, ProcessMetrics, GanttBlock, ScheduleResult } from "./types";

export function sjf(processes: Process[]): ScheduleResult {
  let remaining = [...processes];
  const ganttChart: GanttBlock[] = [];
  const metrics: ProcessMetrics[] = [];
  let currentTime = 0;
  let totalTurnaroundTime = 0;
  let totalWaitTime = 0;

  while (remaining.length > 0) {
    const ready = remaining.filter((p) => p.arrivalTime <= currentTime);

    if (ready.length === 0) {
      const nextArrival = Math.min(...remaining.map((p) => p.arrivalTime));
      ganttChart.push({
        processId: "IDLE",
        startTime: currentTime,
        endTime: nextArrival,
      });
      currentTime = nextArrival;

      continue;
    }

    ready.sort((a, b) =>
      a.burstTime === b.burstTime ? a.burstTime : a.burstTime - b.burstTime,
    );

    const current = ready[0];

    const startTime = currentTime;
    const completionTime = startTime + current.burstTime;
    const turnaroundTime = completionTime - current.arrivalTime;
    const waitingTime = turnaroundTime - current.burstTime;

    ganttChart.push({
      processId: current.id,
      startTime,
      endTime: completionTime,
    });

    metrics.push({
      id: current.id,
      completionTime,
      turnaroundTime,
      waitingTime,
    });

    totalTurnaroundTime += turnaroundTime;
    totalWaitTime += waitingTime;
    currentTime = completionTime;

    remaining = remaining.filter((p) => p.id !== current.id);
  }

  const count = processes.length;

  const avgTurnaroundTime = count === 0 ? 0 : totalTurnaroundTime / count;
  const avgWaitingTime = count === 0 ? 0 : totalWaitTime / count;

  return {
    ganttChart,
    metrics,
    avgTurnaroundTime: Number(avgTurnaroundTime.toFixed(2)),
    avgWaitingTime: Number(avgWaitingTime.toFixed(2)),
  };
}

import { Process, ProcessMetrics, ScheduleResult, GanttBlock } from "./types";
import { Queue } from "@datastructures-js/queue";

interface Remaining extends Process {
  remainingTime: number;
}

export function roundRobin(
  processes: Process[],
  timeQuantum: number,
): ScheduleResult {
  let remaining: Remaining[] = [...processes]
    .sort((a, b) => a.arrivalTime - b.arrivalTime)
    .map((p) => ({
      ...p,
      remainingTime: p.burstTime,
    }));

  const metrics: ProcessMetrics[] = [];
  const ganttChart: GanttBlock[] = [];
  const queue = new Queue<Remaining>();

  let currentTime = 0;
  let totalTurnaroundTime = 0;
  let totalWaitingTime = 0;

  const enqueueArrived = () => {
    while (remaining.length > 0 && remaining[0].arrivalTime <= currentTime) {
      queue.push(remaining.shift()!);
    }
  };

  while (remaining.length > 0 || !queue.isEmpty()) {
    enqueueArrived();

    if (queue.isEmpty()) {
      const nextArrival = remaining[0].arrivalTime;
      ganttChart.push({
        processId: "IDLE",
        startTime: currentTime,
        endTime: nextArrival,
      });
      currentTime = nextArrival;
      continue;
    }

    const current = queue.pop()!;
    const runTime = Math.min(current.remainingTime, timeQuantum);

    ganttChart.push({
      processId: current.id,
      startTime: currentTime,
      endTime: currentTime + runTime,
    });

    currentTime += runTime;
    current.remainingTime -= runTime;

    enqueueArrived();

    if (current.remainingTime > 0) {
      queue.push(current);
    } else {
      const completionTime = currentTime;
      const turnaroundTime = completionTime - current.arrivalTime;
      const waitingTime = turnaroundTime - current.burstTime;

      metrics.push({
        id: current.id,
        completionTime,
        turnaroundTime,
        waitingTime,
      });

      totalTurnaroundTime += turnaroundTime;
      totalWaitingTime += waitingTime;
    }
  }

  const count = processes.length;
  const avgTurnaroundTime = count > 0 ? totalTurnaroundTime / count : 0;
  const avgWaitingTime = count > 0 ? totalWaitingTime / count : 0;

  return {
    ganttChart,
    metrics,
    avgTurnaroundTime: Number(avgTurnaroundTime.toFixed(2)),
    avgWaitingTime: Number(avgWaitingTime.toFixed(2)),
  };
}

import { fcfs } from "./fcfs";
import { Process } from "./types";
import { roundRobin } from "./roundRobin";
import { sjf } from "./sjf";

const sampleProcesses: Process[] = [
  { id: "P1", arrivalTime: 0, burstTime: 2 },
  { id: "P2", arrivalTime: 5, burstTime: 3 },
  { id: "P3", arrivalTime: 6, burstTime: 2 },
  { id: "P4", arrivalTime: 7, burstTime: 1 },
];

const result = roundRobin(sampleProcesses, 1);
console.log(JSON.stringify(result, null, 2));

import { GanttBlock } from "@/lib/schedulers/types";

function randomDarkHex(maxChannel = 80) {
  const channel = () =>
    Math.floor(Math.random() * (maxChannel + 1))
      .toString(16)
      .padStart(2, "0");

  return `#${channel()}${channel()}${channel()}`;
}

const DEFAULT_COLORS: Record<string, string> = {
  IDLE: "#e5e7eb", // gray-200
  P1: "#bbf7d0", // green-200
  P2: "#bfdbfe", // blue-200
  P3: "#fecaca", // red-200
};

interface GanttChartProps {
  ganttChart: GanttBlock[];
}

export default function GanttChart({ ganttChart }: GanttChartProps) {
  if (!ganttChart.length) return null;

  const startOffset = ganttChart[0].startTime;
  const totalTime = ganttChart[ganttChart.length - 1].endTime - startOffset;

  const colors: Record<string, string> = { ...DEFAULT_COLORS };
  ganttChart.forEach((p) => {
    if (!(p.processId in colors)) {
      colors[p.processId] = randomDarkHex();
    }
  });

  return (
    <div className="w-full py-20 px-20 sm:px-5">
      <div className="flex w-full flex-wrap">
        {ganttChart.map((p, index) => {
          const duration = p.endTime - p.startTime;
          const widthPercent = totalTime > 0 ? (duration / totalTime) * 100 : 0;
          const isLast = index === ganttChart.length - 1;
          const isDark = !(p.processId in DEFAULT_COLORS);

          return (
            <div
              key={`${p.processId}-${p.startTime}-${index}`}
              style={{
                backgroundColor: colors[p.processId],
                "--w-mobile": `${100 * widthPercent}px`,
                "--w-desktop": `${150 * widthPercent}px`,
              }}
              className={`relative h-12 flex items-center w-[var(--w-mobile)] sm:w-[var(--w-desktop)] justify-center mb-5 sm:mb-10 border-r border-gray-400 last:border-r-0 text-sm font-medium ${
                isDark ? "text-white" : "text-gray-900"
              }`}
            >
              <span className="truncate px-1">{p.processId}</span>

              <div className="absolute top-full left-0 -translate-x-1/2 flex flex-col items-center">
                <span className="h-2 w-px bg-gray-500" />
                <span className="mt-0.5 text-xs text-white">{p.startTime}</span>
              </div>

              {isLast && (
                <div className="absolute top-full right-0 translate-x-1/2 flex flex-col items-center">
                  <span className="h-2 w-px bg-gray-500" />
                  <span className="mt-0.5 text-xs text-white">{p.endTime}</span>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

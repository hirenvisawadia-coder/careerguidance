type ProgressBarProps = {
  current: number;
  total: number;
};

export default function ProgressBar({ current, total }: ProgressBarProps) {
  const percent = Math.round((current / total) * 100);
  return (
    <div className="w-full">
      <div className="mb-1 text-sm text-slate-500">
        Question {Math.min(current + 1, total)} of {total}
      </div>
      <div className="h-2 w-full rounded-full bg-slate-200">
        <div
          className="h-2 rounded-full bg-teal-500 transition-all"
          style={{ width: `${percent}%` }}
        />
      </div>
    </div>
  );
}

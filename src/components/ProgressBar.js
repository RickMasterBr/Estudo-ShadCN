export default function ProgressBar({ value }) {
    return (
      <div className="w-full h-2 bg-gray-200 rounded-full overflow-hidden">
        <div
          className="h-full rounded-full bg-purple-500 transition-width duration-300"
          style={{ width: `${value}%` }}
        />
      </div>
    );
  }
type ScoreProps = {
  value: number;
  max: number;
};

export function Score({ value, max }: ScoreProps) {
  return (
    <p className="text-sm font-medium text-gray-600">
      Score:{" "}
      <span className="font-bold text-gray-900">
        {value.toFixed(1)} / {max}
      </span>
    </p>
  );
}

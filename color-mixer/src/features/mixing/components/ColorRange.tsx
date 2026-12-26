type ColorRangeProps = {
  label: string;
  value: number;
  accentColor: string;
  onChange: (value: number) => void;
};

export function ColorRange({
  label,
  value,
  accentColor,
  onChange,
}: ColorRangeProps) {
  return (
    <label className="flex flex-col gap-1">
      <span className="flex justify-between text-sm font-medium text-gray-700">
        {label}
        <span>{value}</span>
      </span>
      <input
        type="range"
        min={0}
        max={255}
        value={value}
        onChange={(event) => onChange(Number(event.target.value))}
        style={{ accentColor }}
        className="w-full"
      />
    </label>
  );
}

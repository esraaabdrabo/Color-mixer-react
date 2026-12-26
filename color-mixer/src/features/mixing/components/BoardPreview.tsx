type BoardPreviewProps = {
  targetColor: string;
  mixedColor: string;
};

export function BoardPreview({ targetColor, mixedColor }: BoardPreviewProps) {
  return (
    <div className="grid grid-cols-2 overflow-hidden rounded-2xl border border-gray-200">
      <Swatch label="Target" color={targetColor} />
      <Swatch label="Your mix" color={mixedColor} />
    </div>
  );
}

type SwatchProps = {
  label: string;
  color: string;
};

function Swatch({ label, color }: SwatchProps) {
  return (
    <div className="flex h-40 items-end p-3" style={{ backgroundColor: color }}>
      <span className="rounded-full bg-white/80 px-3 py-1 text-xs font-semibold text-gray-900">
        {label}
      </span>
    </div>
  );
}

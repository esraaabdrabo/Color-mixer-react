import type { RgbColor } from "../models/RgbColor.ts";
import { ColorRange } from "./ColorRange.tsx";

type GameBoardSlidersProps = {
  color: RgbColor;
  onChange: (color: RgbColor) => void;
};

export function GameBoardSliders({ color, onChange }: GameBoardSlidersProps) {
  return (
    <div className="flex flex-col gap-4 rounded-2xl border border-gray-200 p-4">
      <ColorRange
        label="Red"
        value={color.r}
        accentColor="red"
        onChange={(r) => onChange(color.update({ r }))}
      />
      <ColorRange
        label="Green"
        value={color.g}
        accentColor="green"
        onChange={(g) => onChange(color.update({ g }))}
      />
      <ColorRange
        label="Blue"
        value={color.b}
        accentColor="blue"
        onChange={(b) => onChange(color.update({ b }))}
      />
    </div>
  );
}

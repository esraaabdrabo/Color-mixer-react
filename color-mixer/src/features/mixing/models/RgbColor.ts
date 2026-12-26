const MAX_MATCH_DISTANCE = 0.3; // lower = harder

type Oklab = [number, number, number];

function toLinear(channel: number): number {
  const c = channel / 255;
  return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
}

function randomChannel(): number {
  return Math.floor(Math.random() * 256);
}

export class RgbColor {
  constructor(
    public readonly r: number,
    public readonly g: number,
    public readonly b: number,
  ) {}

  static random(): RgbColor {
    return new RgbColor(randomChannel(), randomChannel(), randomChannel());
  }

  update(partial: Partial<{ r: number; g: number; b: number }>): RgbColor {
    return new RgbColor(
      partial.r ?? this.r,
      partial.g ?? this.g,
      partial.b ?? this.b,
    );
  }

  asRGBString(): string {
    return `rgb(${this.r},${this.g},${this.b})`;
  }

  /** 0–100: 100 is a perfect match, 0 is MAX_MATCH_DISTANCE or further away. */
  matchScore(other: RgbColor): number {
    const [l1, a1, b1] = this.toOklab();
    const [l2, a2, b2] = other.toOklab();
    const distance = Math.hypot(l1 - l2, a1 - a2, b1 - b2);
    return Math.round(Math.max(0, 1 - distance / MAX_MATCH_DISTANCE) * 100);
  }

  private toOklab(): Oklab {
    const r = toLinear(this.r);
    const g = toLinear(this.g);
    const b = toLinear(this.b);
    const l = Math.cbrt(0.4122214708 * r + 0.5363325363 * g + 0.0514459929 * b);
    const m = Math.cbrt(0.2119034982 * r + 0.6806995451 * g + 0.1073969566 * b);
    const s = Math.cbrt(0.0883024619 * r + 0.2817188376 * g + 0.6299787005 * b);
    return [
      0.2104542553 * l + 0.793617785 * m - 0.0040720468 * s,
      1.9779984951 * l - 2.428592205 * m + 0.4505937099 * s,
      0.0259040371 * l + 0.7827717662 * m - 0.808675766 * s,
    ];
  }
}

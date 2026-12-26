import type { ButtonHTMLAttributes } from "react";
import { twMerge } from "tailwind-merge";

type RoundedButtonProps = ButtonHTMLAttributes<HTMLButtonElement>;

export function RoundedButton({
  className,
  type = "button",
  ...props
}: RoundedButtonProps) {
  return (
    <button
      type={type}
      className={twMerge(
        "rounded-full bg-gray-900 px-6 py-3 font-semibold text-white transition hover:bg-gray-700 disabled:opacity-50",
        className,
      )}
      {...props}
    />
  );
}

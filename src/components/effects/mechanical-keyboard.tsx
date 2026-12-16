import React from "react";
import type { PressedKey } from "./use-typewriter";

const ROWS: string[][] = [
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "backspace"],
  ["q", "w", "e", "r", "t", "y", "u", "i", "o", "p"],
  ["a", "s", "d", "f", "g", "h", "j", "k", "l", "ñ", "enter"],
  ["shift", "z", "x", "c", "v", "b", "n", "m", ",", "."],
  ["space"],
];

const LABELS: Record<string, string> = {
  backspace: "⌫",
  enter: "↵",
  shift: "⇧",
  space: "",
};

const WIDTHS: Record<string, string> = {
  backspace: "w-12 xl:w-16",
  enter: "w-10 xl:w-14",
  shift: "w-12 xl:w-16",
  space: "w-48 xl:w-64",
};

type Props = { pressed: PressedKey };

const MechanicalKeyboard: React.FC<Props> = ({ pressed }) => {
  const isPressed = (key: string) =>
    !!pressed && (pressed.key === key || (key === "shift" && pressed.shift));

  return (
    <div
      aria-hidden="true"
      className="relative select-none"
      style={{ perspective: "900px" }}
    >
      <div
        className="relative"
        style={{ transform: "rotateX(22deg)", transformStyle: "preserve-3d" }}
      >
        {/* Underglow RGB */}
        <div className="absolute -inset-2 rounded-3xl bg-gradient-to-r from-custom-pink via-purple-500 to-cyan-400 bg-[length:200%_200%] animate-rgb blur-xl opacity-60 motion-reduce:animate-none" />

        {/* Carcasa */}
        <div className="relative rounded-2xl bg-gray-900 border border-gray-700 p-3 xl:p-4 shadow-2xl">
          <div className="flex items-center justify-between mb-2 px-1">
            <span className="text-[9px] font-mono tracking-widest text-gray-500 uppercase">
              karcabcas // mk-01
            </span>
            <span className="flex gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-green-400 shadow-[0_0_6px_#4ade80]" />
              <span className="w-1.5 h-1.5 rounded-full bg-custom-pink shadow-[0_0_6px_#ff69b4] animate-pulse" />
            </span>
          </div>

          <div className="flex flex-col gap-1 xl:gap-1.5">
            {ROWS.map((row, rowIndex) => (
              <div key={rowIndex} className="flex justify-center gap-1 xl:gap-1.5">
                {row.map((key) => {
                  const active = isPressed(key);
                  return (
                    <span
                      key={key}
                      className={`${WIDTHS[key] ?? "w-7 xl:w-9"} h-7 xl:h-9 inline-flex items-center justify-center rounded-md font-mono text-[10px] xl:text-xs uppercase transition-all duration-75
                        ${
                          active
                            ? "translate-y-[3px] border-b border-pink-700 bg-custom-pink text-white shadow-[0_0_16px_#ff69b4]"
                            : "border-b-4 border-gray-950 bg-gradient-to-b from-gray-700 to-gray-800 text-gray-400"
                        }`}
                    >
                      {LABELS[key] ?? key}
                    </span>
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default MechanicalKeyboard;

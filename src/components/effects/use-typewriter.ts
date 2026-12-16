import { useEffect, useState } from "react";

export type PressedKey = { key: string; shift: boolean; id: number } | null;

type Options = {
  typeSpeed?: number;
  deleteSpeed?: number;
  pauseAfterWord?: number;
  pauseBeforeNext?: number;
};

/**
 * Convierte un carácter escrito en la tecla física (layout español)
 * que habría que presionar para obtenerlo.
 */
export const charToKey = (char: string): { key: string; shift: boolean } => {
  if (char === " ") return { key: "space", shift: false };
  if (char === "!" || char === "¡") return { key: "1", shift: true };

  const lower = char.toLowerCase();
  const shift = char !== lower;
  if (lower === "ñ") return { key: "ñ", shift };

  // Quita tildes: "á" -> "a"
  const base = lower.normalize("NFD").replace(/[̀-ͯ]/g, "");
  return { key: base, shift };
};

/**
 * Typewriter que escribe y borra palabras en loop, e informa qué tecla
 * se está presionando en cada momento para animar el teclado.
 */
export const useTypewriter = (
  words: string[],
  {
    typeSpeed = 110,
    deleteSpeed = 50,
    pauseAfterWord = 2000,
    pauseBeforeNext = 500,
  }: Options = {},
) => {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);
  const [pressed, setPressed] = useState<PressedKey>(null);

  useEffect(() => {
    const word = words[wordIndex % words.length];
    const press = (key: string, shift = false) =>
      setPressed((prev) => ({ key, shift, id: (prev?.id ?? 0) + 1 }));

    let delay: number;
    let step: () => void;

    if (!deleting && text === word) {
      delay = pauseAfterWord;
      step = () => setDeleting(true);
    } else if (deleting && text === "") {
      delay = pauseBeforeNext;
      step = () => {
        setDeleting(false);
        setWordIndex((i) => (i + 1) % words.length);
      };
    } else if (deleting) {
      delay = deleteSpeed;
      step = () => {
        setText(text.slice(0, -1));
        press("backspace");
      };
    } else {
      // Pequeña variación para que se sienta humano
      delay = typeSpeed + Math.random() * 60 - 30;
      step = () => {
        const next = word[text.length];
        setText(text + next);
        const { key, shift } = charToKey(next);
        press(key, shift);
      };
    }

    const timeout = setTimeout(step, delay);
    return () => clearTimeout(timeout);
  }, [
    text,
    deleting,
    wordIndex,
    words,
    typeSpeed,
    deleteSpeed,
    pauseAfterWord,
    pauseBeforeNext,
  ]);

  // Suelta la tecla poco después de presionarla
  useEffect(() => {
    if (!pressed) return;
    const timeout = setTimeout(() => setPressed(null), 90);
    return () => clearTimeout(timeout);
  }, [pressed]);

  return { text, pressed };
};

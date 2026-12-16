type Props = { text: string; fullText: string };

const TypingTitle = ({ text, fullText }: Props) => {
  return (
    <p className="text-lg md:text-xl font-mono text-gray-300 min-h-[1.75rem]">
      <span className="sr-only">{fullText}</span>
      <span aria-hidden="true">
        <span className="text-custom-pink">&gt;</span> {text}
        <span className="animate-pulse text-custom-pink">_</span>
      </span>
    </p>
  );
};

export default TypingTitle;

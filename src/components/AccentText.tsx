/** Renders `**text**` as strong accent (metrics, impact). */
export function AccentText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) => {
        if (part.startsWith("**") && part.endsWith("**")) {
          const inner = part.slice(2, -2);
          return (
            <strong
              key={i}
              className="font-semibold text-cyan-200/95 [text-shadow:0_0_20px_rgba(103,232,249,0.2)]"
            >
              {inner}
            </strong>
          );
        }
        return <span key={i}>{part}</span>;
      })}
    </>
  );
}

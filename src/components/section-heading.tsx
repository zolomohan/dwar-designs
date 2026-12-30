export function SectionHeading({
  title,
  text,
  onDark = false,
}: {
  title: string;
  text?: string;
  onDark?: boolean;
}) {
  return (
    <div>
      <h2
        className={`max-w-[18ch] text-4xl leading-[1.02] sm:text-5xl lg:text-6xl ${onDark ? "text-white" : "text-title"}`}
      >
        {title}
      </h2>
      {text && (
        <p
          className={`mt-4 max-w-xl text-lg text-pretty ${onDark ? "text-white/85" : ""}`}
        >
          {text}
        </p>
      )}
    </div>
  );
}

type SimpleRichTextProps = {
  paragraphs: string[];
};

export function SimpleRichText({ paragraphs }: SimpleRichTextProps) {
  return (
    <div className="space-y-5 text-base leading-8 text-[var(--portal-color-text-muted)]">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}

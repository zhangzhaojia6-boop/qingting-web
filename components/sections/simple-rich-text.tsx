type SimpleRichTextProps = {
  paragraphs: string[];
};

export function SimpleRichText({ paragraphs }: SimpleRichTextProps) {
  return (
    <div className="space-y-5 text-base leading-8 text-white/72">
      {paragraphs.map((paragraph) => (
        <p key={paragraph}>{paragraph}</p>
      ))}
    </div>
  );
}


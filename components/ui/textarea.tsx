type TextareaProps = {
  name: string;
  placeholder?: string;
  rows?: number;
};

export function Textarea({ name, placeholder, rows = 5 }: TextareaProps) {
  return (
    <textarea
      name={name}
      placeholder={placeholder}
      rows={rows}
      className="w-full rounded-3xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[var(--accent)] focus:outline-none"
    />
  );
}


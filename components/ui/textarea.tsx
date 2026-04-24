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
      className="w-full rounded-[calc(var(--portal-radius-base)+0.5rem)] border border-[var(--portal-color-border-subtle)] bg-white/90 px-4 py-3 text-sm text-[var(--portal-color-text-primary)] placeholder:text-[var(--portal-color-text-muted)] transition-colors duration-[var(--portal-motion-enter-ms)] focus:border-[var(--portal-color-brand-primary)] focus:outline-none"
    />
  );
}


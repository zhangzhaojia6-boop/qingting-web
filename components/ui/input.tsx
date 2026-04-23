type InputProps = {
  type?: string;
  name: string;
  placeholder?: string;
};

export function Input({ type = "text", name, placeholder }: InputProps) {
  return (
    <input
      type={type}
      name={name}
      placeholder={placeholder}
      className="w-full rounded-[var(--portal-radius-base)] border border-[var(--portal-color-border-subtle)] bg-white/5 px-4 py-3 text-sm text-[var(--portal-color-text-primary)] placeholder:text-white/35 transition-colors duration-[var(--portal-motion-enter-ms)] focus:border-[var(--portal-color-brand-primary)] focus:outline-none"
    />
  );
}


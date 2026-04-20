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
      className="w-full rounded-2xl border border-white/12 bg-white/5 px-4 py-3 text-sm text-white placeholder:text-white/35 focus:border-[var(--accent)] focus:outline-none"
    />
  );
}


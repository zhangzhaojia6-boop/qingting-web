import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Card } from "@/components/ui/card";

type ContactFormProps = {
  mode: "contact" | "book";
  action: string;
};

const teamSizeOptions = ["1-10", "11-50", "50-200", "200+"];

export function ContactForm({ mode, action }: ContactFormProps) {
  const isBookMode = mode === "book";

  return (
    <Card className="p-6 md:p-8">
      <form action={action} method="post" className="grid gap-5">
        <input type="hidden" name="formMode" value={mode} />
        <div className="grid gap-5 md:grid-cols-2">
          <label className="grid gap-2 text-sm text-[var(--portal-color-text-muted)]">
            姓名
            <Input name="name" placeholder="输入姓名" />
          </label>
          <label className="grid gap-2 text-sm text-[var(--portal-color-text-muted)]">
            邮箱
            <Input name="email" type="email" placeholder="name@company.com" />
          </label>
        </div>

        <label className="grid gap-2 text-sm text-[var(--portal-color-text-muted)]">
          公司名称
          <Input name="company" placeholder="输入公司名称" />
        </label>

        {isBookMode ? (
          <label className="grid gap-2 text-sm text-[var(--portal-color-text-muted)]">
            团队规模
            <select
              name="teamSize"
              className="w-full rounded-[var(--portal-radius-base)] border border-[var(--portal-color-border-subtle)] bg-white/90 px-4 py-3 text-sm text-[var(--portal-color-text-primary)] transition-colors duration-[var(--portal-motion-enter-ms)] focus:border-[var(--portal-color-brand-primary)] focus:outline-none"
              defaultValue=""
            >
              <option value="" disabled className="text-black">
                请选择团队规模
              </option>
              {teamSizeOptions.map((option) => (
                <option key={option} value={option} className="text-black">
                  {option}
                </option>
              ))}
            </select>
          </label>
        ) : null}

        <label className="grid gap-2 text-sm text-[var(--portal-color-text-muted)]">
          {isBookMode ? "优先流程" : "流程问题"}
          <Textarea
            name={isBookMode ? "useCase" : "message"}
            placeholder={
              isBookMode
                ? "描述你希望优先优化的流程、现状和目标。"
                : "描述目前最耗时、最重复或最影响结果的流程问题。"
            }
          />
        </label>

        {["utm_source", "utm_medium", "utm_campaign", "utm_term", "utm_content"].map((field) => (
          <input key={field} type="hidden" name={field} value="" />
        ))}

        <button
          type="submit"
          className="inline-flex items-center justify-center rounded-full bg-[var(--portal-color-brand-primary)] px-6 py-3 text-sm font-medium text-white transition-transform duration-[var(--portal-motion-enter-ms)] hover:-translate-y-0.5"
        >
          {isBookMode ? "提交预约需求" : "提交咨询"}
        </button>
      </form>
    </Card>
  );
}


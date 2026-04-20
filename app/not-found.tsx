import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Section } from "@/components/ui/section";

export default function NotFound() {
  return (
    <Section>
      <Card className="px-6 py-10 md:px-10 md:py-14">
        <p className="text-sm font-medium uppercase tracking-[0.24em] text-[var(--accent)]">404</p>
        <h1 className="mt-4 text-4xl font-semibold tracking-tight text-white md:text-6xl">
          页面不存在或已经调整位置
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-white/70">
          你可以返回首页，或者直接进入解决方案页继续查看我们的能力结构。
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row">
          <Button href="/">返回首页</Button>
          <Button href="/solutions" variant="secondary">
            查看解决方案
          </Button>
        </div>
      </Card>
    </Section>
  );
}

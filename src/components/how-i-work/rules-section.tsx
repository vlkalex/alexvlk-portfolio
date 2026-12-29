import { SectionHeading } from "@/components/ui/section-heading";

export function RulesSection() {
  return (
    <section className="pb-24">
      <div className="space-y-6">
        <SectionHeading>From 47 rules to three</SectionHeading>
        <p className="max-w-3xl text-xl leading-relaxed">
          I used to give agents 47 coding rules. In December I had them tested
          on current models, and only three still made a clear difference:
          expect values you don&apos;t know yet, say when something is missing,
          and put new features behind a switch. One old rule even caused a bug,
          where a screen stopped updating after a single failed request. It was
          a small test, with Claude models only, but I kept just those three.
        </p>
      </div>
    </section>
  );
}

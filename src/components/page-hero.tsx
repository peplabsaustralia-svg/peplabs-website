import { Reveal } from "@/components/reveal";

export function PageHero({
  eyebrow,
  title,
  body,
}: {
  eyebrow: string;
  title: string;
  body: string;
}) {
  return (
    <section className="page-shell pt-16 pb-10 md:pt-24 md:pb-14">
      <Reveal>
        <div className="glass-panel p-8 md:p-10">
          <p className="section-kicker">{eyebrow}</p>
          <h1 className="display-title mt-5 max-w-4xl text-4xl text-black md:text-6xl">
            {title}
          </h1>
          <p className="mt-5 max-w-3xl text-base leading-8 text-black/65 md:text-lg">
            {body}
          </p>
        </div>
      </Reveal>
    </section>
  );
}
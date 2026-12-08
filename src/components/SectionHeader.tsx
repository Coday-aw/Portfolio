import Reveal from "./Reveal";

type SectionHeaderProps = {
  eyebrow: string;
  title: string;
  highlight: string;
};

export default function SectionHeader({ eyebrow, title, highlight }: SectionHeaderProps) {
  return (
    <Reveal className="text-center mb-14">
      <p className="inline-flex items-center gap-3 text-sm font-mono text-primary tracking-widest uppercase mb-4">
        <span className="h-px w-8 bg-linear-to-r from-transparent to-primary" />
        {eyebrow}
        <span className="h-px w-8 bg-linear-to-l from-transparent to-primary" />
      </p>
      <h2 className="text-3xl sm:text-5xl font-bold tracking-tight">
        {title} <span className="gradient-text">{highlight}</span>
      </h2>
    </Reveal>
  );
}

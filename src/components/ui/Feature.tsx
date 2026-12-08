import type { LucideIcon } from "lucide-react";

interface FeatureProps {
  icon: LucideIcon;
  title: string;
  text: string;
}

export function Feature({ icon: Icon, title, text }: FeatureProps) {
  return (
    <div className="rounded-2xl bg-white p-6">
      <Icon className="mb-5 text-clay" size={26} />
      <h3 className="font-display text-xl">{title}</h3>
      <p className="mt-2 text-sm leading-6 text-ink/60">{text}</p>
    </div>
  );
}

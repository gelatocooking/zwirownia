type SectionHeaderProps = {
  title: string;
  lead?: string;
  eyebrow?: string;
  align?: "left" | "center";
};

export default function SectionHeader({
  title,
  lead,
  eyebrow,
  align = "left",
}: SectionHeaderProps) {
  return (
    <header className={`section-header section-header--${align}`}>
      {eyebrow ? <p className="eyebrow">{eyebrow}</p> : null}
      <h2 className="section-title">{title}</h2>
      {lead ? <p className="section-lead">{lead}</p> : null}
    </header>
  );
}

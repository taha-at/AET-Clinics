interface SectionHeaderProps {
  eyebrow?: string;
  /** Title split across two lines; the second line renders in the italic accent style. */
  title: [string, string];
  description?: string;
}

export default function SectionHeader({
  eyebrow,
  title,
  description,
}: SectionHeaderProps) {
  return (
    <div className="section-header">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="section-title">
        {title[0]}
        <br />
        <em>{title[1]}</em>
      </h2>
      {description && <p className="section-description">{description}</p>}
    </div>
  );
}

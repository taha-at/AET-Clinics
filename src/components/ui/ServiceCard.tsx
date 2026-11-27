import Link from "next/link";

interface ServiceCardProps {
  icon: string;
  title: string;
  description: string;
  href?: string;
  linkLabel?: string;
}

export default function ServiceCard({
  icon,
  title,
  description,
  href,
  linkLabel = "Learn More",
}: ServiceCardProps) {
  return (
    <div className="service-card">
      <div className="service-icon">
        <i className={icon} aria-hidden="true"></i>
      </div>
      <h3 className="service-title">{title}</h3>
      <p className="service-desc">{description}</p>
      {href && (
        <Link href={href} className="service-link">
          {linkLabel} <i className="fa-solid fa-arrow-right" aria-hidden="true"></i>
        </Link>
      )}
    </div>
  );
}

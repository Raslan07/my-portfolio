interface SectionLabelProps {
  label?: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}

export function SectionLabel({ title, description, align = "left" }: SectionLabelProps) {
  return (
    <div className={align === "center" ? "text-center" : ""}>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

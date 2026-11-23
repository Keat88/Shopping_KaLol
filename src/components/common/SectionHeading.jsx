import { memo } from "react";

function SectionHeading({ eyebrow, title, description, action, align = "left" }) {
  const center = align === "center";
  return (
    <div className={`mb-10 flex flex-col gap-4 md:mb-12 ${center ? "items-center text-center" : "md:flex-row md:items-end md:justify-between"}`}>
      <div className={center ? "max-w-2xl" : ""}>
        {eyebrow && <p className="eyebrow mb-3">{eyebrow}</p>}
        <h2 className="font-display text-3xl font-semibold tracking-tight leading-tight md:text-[2.5rem]">{title}</h2>
        {description && <p className={`text-subtle mt-3 leading-7 ${center ? "mx-auto" : "max-w-2xl"}`}>{description}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
}

export default memo(SectionHeading);

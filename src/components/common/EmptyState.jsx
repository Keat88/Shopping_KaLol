import { memo } from "react";

function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card-surface p-10 md:p-16 text-center">
      {Icon && (
        <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full bg-muted text-subtle">
          <Icon size={28} strokeWidth={1.5} />
        </div>
      )}
      <h3 className="text-xl font-semibold tracking-tight mb-2">{title}</h3>
      {description && <p className="text-subtle max-w-md mx-auto mb-7 leading-7">{description}</p>}
      {action}
    </div>
  );
}

export default memo(EmptyState);

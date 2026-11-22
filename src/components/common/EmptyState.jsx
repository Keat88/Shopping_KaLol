export default function EmptyState({ icon: Icon, title, description, action }) {
  return (
    <div className="card-surface p-10 md:p-16 text-center">
      {Icon && <div className="w-16 h-16 rounded-full bg-muted grid place-items-center mx-auto mb-5 text-subtle"><Icon size={28} strokeWidth={1.5} /></div>}
      <h3 className="text-xl font-semibold tracking-tight mb-2">{title}</h3>
      {description && <p className="text-subtle max-w-md mx-auto mb-7 leading-7">{description}</p>}
      {action}
    </div>
  );
}

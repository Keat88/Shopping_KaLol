import { Link } from "react-router-dom";
export default function Breadcrumb({ items = [] }) {
  return (
    <nav aria-label="Breadcrumb" className="text-sm text-subtle mb-6">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link to="/" className="hover:text-foreground transition-colors">Home</Link></li>
        {items.map((item, i) => (
          <li key={i} className="flex items-center gap-2">
            <span className="text-border-strong">/</span>
            {item.to ? <Link to={item.to} className="hover:text-foreground transition-colors">{item.label}</Link> : <span className="text-foreground font-medium">{item.label}</span>}
          </li>
        ))}
      </ol>
    </nav>
  );
}

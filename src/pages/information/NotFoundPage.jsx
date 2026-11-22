import { Link } from "react-router-dom";
export default function NotFoundPage() {
  return (
    <div className="container-app py-16 md:py-24">
      <div className="max-w-2xl mx-auto card-surface p-10 text-center">
        <p className="text-sm font-bold uppercase tracking-wider text-primary">404</p>
        <h1 className="text-4xl md:text-5xl font-bold mt-2">Page not found</h1>
        <p className="text-subtle mt-4">The page you're looking for doesn't exist or may have been moved.</p>
        <div className="flex justify-center gap-3 mt-8"><Link to="/" className="btn btn-primary">Back to Home</Link><Link to="/shop" className="btn btn-outline">Browse Shop</Link></div>
      </div>
    </div>
  );
}

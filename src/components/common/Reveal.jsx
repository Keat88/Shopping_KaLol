import { useEffect, useRef } from "react";
import { cn } from "../../utils/helpers";

let sharedObserver;

function getObserver() {
  if (typeof IntersectionObserver === "undefined") return null;
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add("is-visible");
        sharedObserver.unobserve(entry.target);
      });
    }, { rootMargin: "0px 0px -40px 0px", threshold: 0.05 });
  }
  return sharedObserver;
}

export default function Reveal({ as: Tag = "div", className = "", delay, style, children, ...props }) {
  const ref = useRef(null);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = getObserver();
    if (!observer) { node.classList.add("is-visible"); return undefined; }
    observer.observe(node);
    return () => observer.unobserve(node);
  }, []);

  return <Tag ref={ref} className={cn("reveal", className)} style={delay ? { ...style, transitionDelay: delay } : style} {...props}>{children}</Tag>;
}

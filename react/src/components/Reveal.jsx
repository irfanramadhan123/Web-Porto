import { useEffect, useRef, useState } from "react";

// Isi muncul perlahan saat pertama kali terlihat di layar
export default function Reveal({ as: Tag = "div", className = "", children, ...props }) {
  const element = useRef(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      setShown(true);
      observer.disconnect();
    }, { threshold: 0.15 });
    observer.observe(element.current);
    return () => observer.disconnect();
  }, []);

  return (
    <Tag ref={element} className={`${className} reveal ${shown ? "in" : ""}`} {...props}>
      {children}
    </Tag>
  );
}

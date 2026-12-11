import { useEffect, useRef } from "react";
import { animate, createScope } from "animejs";

export default function RevealPage({ children }) {
  const rootRef = useRef(null);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const targets = Array.from(root.querySelectorAll("[data-sr-reveal]"));
    if (reducedMotion || !targets.length || !("IntersectionObserver" in window)) return undefined;

    let observer;
    let scope;
    try {
      root.classList.add("sr-reveal-enabled");
      // Fail open: manuscript content must remain visible if the observer or
      // animation library does not run. Animation is progressive enhancement.
      targets.forEach((element) => {
        element.style.willChange = "opacity, transform";
      });

      scope = createScope({ root }).add(() => {
        observer = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            observer.unobserve(entry.target);
            try {
              animate(entry.target, {
                opacity: [0, 1],
                y: [26, 0],
                duration: 820,
                ease: "out(3)"
              });
            } catch (error) {
              entry.target.style.opacity = "1";
              entry.target.style.transform = "none";
              console.error("SR reveal animation fallback:", error);
            }
          });
        }, {
          threshold: 0.12,
          rootMargin: "0px 0px -7% 0px"
        });

        targets.forEach((element) => observer.observe(element));
      });
    } catch (error) {
      root.classList.remove("sr-reveal-enabled");
      targets.forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("will-change");
      });
      console.error("SR page reveal fallback:", error);
    }

    return () => {
      observer?.disconnect();
      scope?.revert();
      root.classList.remove("sr-reveal-enabled");
      targets.forEach((element) => {
        element.style.removeProperty("opacity");
        element.style.removeProperty("will-change");
      });
    };
  }, []);

  return <div ref={rootRef} className="sr-reveal-page">{children}</div>;
}

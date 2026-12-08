import { useEffect } from "react";
import { createScope, createTimeline, stagger } from "animejs";

const INTRO_STORAGE_KEY = "sr_archive_intro_v1";

export function useIntroExperience(rootRef) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let hasSeenIntro = false;
    try {
      hasSeenIntro = window.localStorage.getItem(INTRO_STORAGE_KEY) === "complete";
    } catch {
      hasSeenIntro = false;
    }

    root.classList.remove("sr-intro-pending");
    if (reducedMotion) {
      root.classList.add("sr-intro-reduced", "sr-intro-complete");
      return undefined;
    }

    root.classList.add("sr-intro-controlled");
    root.classList.remove("sr-intro-reduced");

    const finish = () => {
      root.classList.add("sr-intro-complete");
      root.classList.remove("sr-intro-pending");
      if (!hasSeenIntro) {
        try {
          window.localStorage.setItem(INTRO_STORAGE_KEY, "complete");
        } catch {
          // The intro still completes when browser storage is unavailable.
        }
      }
    };

    let scope;
    try {
      scope = createScope({ root }).add(() => {
        const timeline = createTimeline({
          defaults: { ease: "out(3)" }
        });

        if (!hasSeenIntro) {
          timeline
            .add(root.querySelector(".opening-overline"), {
              opacity: [0, 1],
              translateY: [14, 0],
              duration: 850
            }, 0)
            .add(root.querySelector(".batman-grid"), {
              opacity: [0, 1],
              duration: 1600
            }, 0)
            .add(root.querySelector(".batman-beam"), {
              opacity: [0, 0.52],
              duration: 1800
            }, 500)
            .add(root.querySelector(".batman-crest"), {
              opacity: [0, 0.105],
              duration: 1900
            }, 900)
            .add(root.querySelectorAll(".bat-flight"), {
              opacity: [0, 0.22],
              scale: [0.72, 1],
              delay: stagger(85),
              duration: 1100
            }, 1800)
            .add(root.querySelectorAll(".name-first .sr-name-char"), {
              opacity: [0, 1],
              translateY: [58, 0],
              rotateX: [-42, 0],
              delay: stagger(92),
              duration: 1100
            }, 2800)
            .add(root.querySelectorAll(".name-last .sr-name-char"), {
              opacity: [0, 1],
              translateY: [58, 0],
              rotateX: [-42, 0],
              delay: stagger(92),
              duration: 1100
            }, 4200)
            .add(root.querySelector(".opening-rule span"), {
              width: ["0%", "100%"],
              opacity: [0, 1],
              duration: 1100
            }, 5900)
            .add(root.querySelector(".opening-role"), {
              opacity: [0, 1],
              translateY: [18, 0],
              duration: 850
            }, 6800)
            .add(root.querySelector(".opening-disciplines"), {
              opacity: [0, 1],
              translateY: [18, 0],
              duration: 850
            }, 7350)
            .add([root.querySelector(".opening-bottom"), root.querySelector(".opening-edge")], {
              opacity: [0, 1],
              translateY: [12, 0],
              duration: 800
            }, 8200)
            .call(finish, 9200);
        } else {
          timeline
            .add(root.querySelector(".opening-overline"), {
              opacity: [0, 1],
              translateY: [8, 0],
              duration: 350
            }, 0)
            .add(root.querySelectorAll(".sr-name-char"), {
              opacity: [0, 1],
              translateY: [20, 0],
              delay: stagger(24),
              duration: 420
            }, 120)
            .add(root.querySelector(".opening-rule span"), {
              width: ["0%", "100%"],
              opacity: [0, 1],
              duration: 420
            }, 420)
            .add([root.querySelector(".opening-role"), root.querySelector(".opening-disciplines")], {
              opacity: [0, 1],
              translateY: [10, 0],
              delay: stagger(90),
              duration: 380
            }, 540)
            .add([root.querySelector(".opening-bottom"), root.querySelector(".opening-edge")], {
              opacity: [0, 1],
              translateY: [8, 0],
              duration: 350
            }, 760)
            .call(finish, 1850);
        }
      });
    } catch (error) {
      root.classList.add("sr-intro-complete");
      root.classList.remove("sr-intro-controlled");
      console.error("SR intro animation fallback:", error);
      finish();
    }

    return () => {
      scope?.revert();
    };
  }, [rootRef]);
}

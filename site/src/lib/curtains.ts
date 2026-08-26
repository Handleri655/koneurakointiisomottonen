import { animate } from "motion";

type Direction = "left" | "right" | "up" | "down";

const defaultTransition = {
  duration: 0.5,
  ease: [0.76, 0, 0.24, 1] as const,
};

type WipeTransition = typeof defaultTransition;

type WipeOptions = {
  direction?: Direction | [Direction, Direction];
  directionMode?: "normal" | "reverse";
  angle?: number;
};

type Effect = {
  setup: (container: HTMLElement, box: { width: number; height: number }) => void;
  cover: (transition?: WipeTransition) => { finished: Promise<unknown> };
  reveal: (transition?: WipeTransition) => { finished: Promise<unknown> };
};

function slide(
  panel: HTMLElement,
  axis: "x" | "y",
  from: number,
  to: number,
  transition: WipeTransition,
) {
  return axis === "x"
    ? animate(panel, { x: [from, to] }, transition)
    : animate(panel, { y: [from, to] }, transition);
}

/** Motion+ `wipe()` — a solid panel with a slanted leading edge. */
export function wipe(options: WipeOptions = {}): Effect {
  const coverDir = Array.isArray(options.direction)
    ? options.direction[0]
    : (options.direction ?? "left");
  const angle = options.angle ?? 12;
  const mode = options.directionMode ?? "normal";

  let panel: HTMLElement;
  let travel = 0;

  return {
    setup(container, box) {
      const vertical = coverDir === "up" || coverDir === "down";
      const extra = Math.tan((Math.abs(angle) * Math.PI) / 180) * (vertical ? box.width : box.height);
      travel = (vertical ? box.height : box.width) + extra;

      panel = document.createElement("div");
      panel.className = "motion-curtain";

      if (vertical) {
        Object.assign(panel.style, {
          position: "absolute",
          left: "0",
          top: coverDir === "down" ? `-${extra}px` : "0",
          width: `${box.width}px`,
          height: `${box.height + extra}px`,
          clipPath:
            coverDir === "up"
              ? `polygon(0 ${extra}px, 100% 0, 100% 100%, 0 100%)`
              : `polygon(0 0, 100% 0, 100% calc(100% - ${extra}px), 0 100%)`,
        });
      } else {
        Object.assign(panel.style, {
          position: "absolute",
          top: "0",
          left: coverDir === "left" ? `-${extra}px` : "0",
          width: `${box.width + extra}px`,
          height: `${box.height}px`,
          clipPath:
            coverDir === "left"
              ? `polygon(${extra}px 0, 100% 0, 100% 100%, 0 100%)`
              : `polygon(0 0, calc(100% - ${extra}px) 0, 100% 100%, 0 100%)`,
        });
      }

      container.appendChild(panel);

      const from = coverDir === "left" || coverDir === "up" ? travel : -travel;
      panel.style.transform =
        coverDir === "up" || coverDir === "down" ? `translateY(${from}px)` : `translateX(${from}px)`;
    },
    cover(transition = defaultTransition) {
      const axis = coverDir === "up" || coverDir === "down" ? "y" : "x";
      const from = coverDir === "left" || coverDir === "up" ? travel : -travel;
      return slide(panel, axis, from, 0, transition);
    },
    reveal(transition = defaultTransition) {
      const axis = coverDir === "up" || coverDir === "down" ? "y" : "x";
      const past = coverDir === "left" || coverDir === "up" ? -travel : travel;
      const back = coverDir === "left" || coverDir === "up" ? travel : -travel;
      return slide(panel, axis, 0, mode === "reverse" ? back : past, transition);
    },
  };
}

export async function curtains(
  update: () => void | Promise<void>,
  options: {
    effect?: Effect;
    transition?: WipeTransition | [WipeTransition, WipeTransition];
  } = {},
) {
  if (typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    await update();
    return;
  }

  const effect = options.effect ?? wipe({ direction: "left", angle: 12 });
  const coverTransition = Array.isArray(options.transition)
    ? options.transition[0]
    : (options.transition ?? defaultTransition);
  const revealTransition = Array.isArray(options.transition)
    ? options.transition[1]
    : (options.transition ?? defaultTransition);

  const overlay = document.createElement("div");
  overlay.className = "motion-curtains";
  overlay.setAttribute("popover", "manual");
  document.body.appendChild(overlay);

  try {
    overlay.showPopover();
  } catch {
    Object.assign(overlay.style, {
      position: "fixed",
      inset: "0",
      zIndex: "2147483646",
    });
  }

  const box = {
    width: window.innerWidth,
    height: window.innerHeight,
  };
  effect.setup(overlay, box);

  await effect.cover(coverTransition).finished;
  await update();
  await effect.reveal(revealTransition).finished;

  overlay.hidePopover?.();
  overlay.remove();
}

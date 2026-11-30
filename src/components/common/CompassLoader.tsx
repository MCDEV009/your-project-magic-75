import { useEffect, useRef, useState } from "react";
import { useLocation } from "react-router-dom";

const css = `
.cl-svg{animation:cl-fade 2.4s infinite both}
.cl-ring{transform-box:view-box;transform-origin:158px 28.5px;animation:cl-ring 2.4s infinite both}
.cl-leg1{stroke-dasharray:1;animation:cl-leg1 2.4s infinite both}
.cl-leg2{transform-box:view-box;transform-origin:156.5px 33px;animation:cl-leg2 2.4s infinite both}
.cl-belt{stroke-dasharray:1;animation:cl-belt 2.4s infinite both}
@keyframes cl-ring{0%{transform:scale(0);animation-timing-function:cubic-bezier(.3,1.6,.5,1)}20%,100%{transform:scale(1)}}
@keyframes cl-leg1{0%,25%{stroke-dashoffset:1;animation-timing-function:ease-in}50%,100%{stroke-dashoffset:0}}
@keyframes cl-leg2{0%,28%{transform:scaleY(0)}54%,100%{transform:scaleY(1)}}
@keyframes cl-belt{0%,55%{stroke-dashoffset:1;animation-timing-function:ease-out}75%,100%{stroke-dashoffset:0}}
@keyframes cl-fade{0%,92%{opacity:1}100%{opacity:0}}
@media (prefers-reduced-motion: reduce){.cl-svg,.cl-ring,.cl-leg1,.cl-leg2,.cl-belt{animation:none!important;opacity:1;transform:none;stroke-dashoffset:0}}
`;

function CompassSvg({ className }: { className?: string }) {
  return (
    <svg viewBox="134 12 48 68" role="img" aria-label="Yuklanmoqda" className={`cl-svg ${className ?? ""}`}>
      <style>{css}</style>
      <path className="cl-leg1" pathLength={1} d="M158.5 33.5 L168 66" fill="none" stroke="#14A3A0" strokeWidth={4} />
      <polygon className="cl-leg2" points="155.4,32.4 160.6,33.6 147.5,68" fill="#14A3A0" />
      <circle className="cl-ring" cx={158} cy={28.5} r={3.8} fill="none" stroke="#E8A317" strokeWidth={2.6} />
      <path className="cl-belt" pathLength={1} d="M152.5 54 Q158 60 164 54" fill="none" stroke="#E8A317" strokeWidth={3} />
    </svg>
  );
}

export function CompassLoader({ inline = false, visible = true }: { inline?: boolean; visible?: boolean }) {
  if (inline) {
    return (
      <div className="grid w-full place-items-center py-16">
        <CompassSvg className="h-16 w-auto" />
      </div>
    );
  }
  return (
    <div
      className={`fixed inset-0 z-[100] grid place-items-center bg-background/70 backdrop-blur-sm transition-opacity duration-200 ${visible ? "opacity-100" : "pointer-events-none opacity-0"}`}
      aria-busy={visible}
    >
      <CompassSvg className="h-20 w-auto" />
    </div>
  );
}

/** Shows the compass overlay when a route change takes > 150 ms; keeps it ≥ 450 ms. */
export function NavigationLoader() {
  const location = useLocation();
  const [mounted, setMounted] = useState(false);
  const [visible, setVisible] = useState(false);
  const first = useRef(true);
  const shownAt = useRef(0);

  useEffect(() => {
    if (first.current) { first.current = false; return; }
    let raf1 = 0, raf2 = 0, hideT = 0, unmountT = 0;
    const showT = window.setTimeout(() => {
      shownAt.current = performance.now();
      setMounted(true);
      requestAnimationFrame(() => setVisible(true));
    }, 150);
    // New page has rendered & painted once two frames pass.
    raf1 = requestAnimationFrame(() => {
      raf2 = requestAnimationFrame(() => {
        window.clearTimeout(showT);
        if (!shownAt.current) return;
        const wait = Math.max(0, 450 - (performance.now() - shownAt.current));
        hideT = window.setTimeout(() => {
          setVisible(false);
          unmountT = window.setTimeout(() => { setMounted(false); shownAt.current = 0; }, 200);
        }, wait);
      });
    });
    return () => {
      window.clearTimeout(showT); window.clearTimeout(hideT); window.clearTimeout(unmountT);
      cancelAnimationFrame(raf1); cancelAnimationFrame(raf2);
    };
  }, [location.pathname]);

  return mounted ? <CompassLoader visible={visible} /> : null;
}

// Shared keyframes for the animated copy of a component.
// A layout lists its animation in a `motion` CSS string and refers to these frames by name
// (`animation: rise .7s both`). Only the frames a layout really uses are exported, renamed
// with the component prefix so two components never collide on one page.
export const MOTION_FRAMES = `
@keyframes rise { from { opacity: 0; transform: translateY(1.25rem); } to { opacity: 1; transform: none; } }
@keyframes drop { from { opacity: 0; transform: translateY(-.9rem); } to { opacity: 1; transform: none; } }
@keyframes fade { from { opacity: 0; } to { opacity: 1; } }
@keyframes pop { from { opacity: 0; transform: scale(.92); } to { opacity: 1; transform: none; } }
@keyframes slide-in { from { opacity: 0; transform: translateX(-1.25rem); } to { opacity: 1; transform: none; } }
@keyframes slide-in-end { from { opacity: 0; transform: translateX(1.25rem); } to { opacity: 1; transform: none; } }
@keyframes float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-.65rem); } }
@keyframes drift { 0%, 100% { transform: translate(0, 0); } 50% { transform: translate(1.1rem, -.7rem); } }
@keyframes pulse { 0%, 100% { opacity: 1; } 50% { opacity: .45; } }
@keyframes ping { 0% { transform: scale(1); opacity: .6; } 80%, 100% { transform: scale(2.4); opacity: 0; } }
@keyframes shimmer { to { background-position: -200% 0; } }
@keyframes spin { to { transform: rotate(360deg); } }
@keyframes grow-x { from { transform: scaleX(0); } to { transform: scaleX(1); } }
@keyframes grow-y { from { transform: scaleY(0); } to { transform: scaleY(1); } }
@keyframes blink { 50% { opacity: 0; } }
@keyframes wiggle { 0%, 100% { rotate: 0deg; } 25% { rotate: -4deg; } 75% { rotate: 4deg; } }
@keyframes draw { from { stroke-dashoffset: 1; } to { stroke-dashoffset: 0; } }
@keyframes sheen { from { background-position: 150% 0; } to { background-position: -50% 0; } }
@keyframes tick { from { transform: translateY(100%); } to { transform: none; } }
@keyframes am-rise { from { opacity: 0; translate: 0 1.1rem; filter: blur(5px); } }
@keyframes am-fade { from { opacity: 0; } }
@keyframes am-pop { from { opacity: 0; scale: .9; } }
@keyframes am-zoom { from { scale: 1.14; opacity: 0; } }
@keyframes am-float { 0%, 100% { translate: 0 0; } 50% { translate: 0 -.6rem; } }
@keyframes am-drift { 0%, 100% { translate: 0 0; scale: 1; } 50% { translate: 1.5rem -1rem; scale: 1.08; } }
@keyframes am-pulse { 0%, 100% { opacity: 1; scale: 1; } 50% { opacity: .55; scale: .82; } }
@keyframes marquee { to { translate: -50% 0; } }
@keyframes marquee-rev { from { translate: -50% 0; } to { translate: 0 0; } }
@keyframes wipe { from { clip-path: inset(0 100% 0 0); } to { clip-path: inset(0 0 0 0); } }
@keyframes spin-slow { to { rotate: 360deg; } }
@keyframes stripes { to { background-position: 0 -3rem; } }
@keyframes shine { from { translate: -120% 0; } to { translate: 220% 0; } }
@keyframes tilt { 0%, 100% { rotate: -1.2deg; } 50% { rotate: 1.2deg; } }
@keyframes rise-in { from { opacity: 0; translate: 0 2rem; } }
@keyframes line-grow { from { scale: 0 1; } }
`;

export const MOTION_FRAME_NAMES = [...MOTION_FRAMES.matchAll(/@keyframes ([\w-]+)/g)].map((m) => m[1]);

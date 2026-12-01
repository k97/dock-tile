import { useId } from "react";

// The blob outline of the owner's mark, drawn once for the fill, the gloss and the rim.
const SHAPE =
  "M120.284 205.213L119.002 204.142L117.719 205.213C72.9931 242.589 33.544 242.379 14.5823 223.418C-4.37941 204.456 -4.58884 165.008 32.787 120.282L33.8587 119L32.787 117.717C-4.58884 72.9921 -4.37941 33.5436 14.5823 14.5821C33.544 -4.37934 72.9931 -4.58874 117.719 32.7866L119.002 33.8584L120.284 32.7864C165.001 -4.58863 204.45 -4.37944 223.414 14.5822C242.378 33.5438 242.592 72.9923 205.216 117.717L204.144 119L205.217 120.283C242.591 164.973 242.379 204.422 223.414 223.392C204.45 242.363 165 242.588 120.284 205.213Z";

// The owner's mark for the footer (owner, 2026-12-01): the "K." badge from rkarthik.co, with its green
// swapped for the Dock Tile logo's own orange and gradient (#FA491B, 50% to 100% opacity). Inline so the footer
// can grey it at rest and colour it on hover from the parent `group`. Glass and edge match the site's own
// surfaces: the gloss is `button-gloss`'s gradient (lit top, faint bottom shade), the lit inner edge its
// inset highlights, and the outer line the 1 px `white/10` hairline every dark band carries (1 px here is
// ~5.4 units: the badge is drawn at 44 px from a 238 unit box). The source file's drop shadow is left out
// (10% black, invisible on the dark band).
export function OwnerMark({ className }: { className?: string }) {
  const id = useId();
  const fill = `${id}-fill`;
  const gloss = `${id}-gloss`;
  const lit = `${id}-lit`;
  const clip = `${id}-clip`;
  return (
    <svg aria-hidden viewBox="0 0 238 238" fill="none" className={className}>
      <path d={SHAPE} fill={`url(#${fill})`} />
      <path d={SHAPE} fill={`url(#${gloss})`} />
      {/* the inner half of a wide stroke, lit at the top edge and shaded at the bottom */}
      <path d={SHAPE} stroke={`url(#${lit})`} strokeWidth="10.8" clipPath={`url(#${clip})`} />
      <path d={SHAPE} stroke="white" strokeOpacity="0.1" strokeWidth="5.4" />
      <path
        d="M92.9211 125.504L83.6242 136.752V161.669H59V62H83.6242V103.434L117.671 62H145.059L109.128 106.139L146.944 161.669H118.048L92.9211 125.504Z"
        fill="white"
      />
      <circle cx="170.411" cy="144.919" r="16.3826" fill="white" />
      <defs>
        <clipPath id={clip}>
          <path d={SHAPE} />
        </clipPath>
        {/* The Dock Tile logo's own gradient, as is: its dome runs #FA491B from 50% to 100% opacity, top to bottom. */}
        <linearGradient id={fill} x1="119" y1="0" x2="119" y2="238" gradientUnits="userSpaceOnUse">
          <stop stopColor="#FA491B" stopOpacity="0.5" />
          <stop offset="1" stopColor="#FA491B" />
        </linearGradient>
        <linearGradient id={gloss} x1="119" y1="0" x2="119" y2="238" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.22" />
          <stop offset="0.4" stopColor="white" stopOpacity="0.06" />
          <stop offset="0.5" stopColor="white" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.1" />
        </linearGradient>
        <linearGradient id={lit} x1="119" y1="0" x2="119" y2="238" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" stopOpacity="0.35" />
          <stop offset="0.3" stopColor="white" stopOpacity="0" />
          <stop offset="0.7" stopColor="black" stopOpacity="0" />
          <stop offset="1" stopColor="black" stopOpacity="0.18" />
        </linearGradient>
      </defs>
    </svg>
  );
}

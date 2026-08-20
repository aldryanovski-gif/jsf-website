type Props = {
  className?: string;
  /** Рисува чертите при зареждане. Изключено = статичен знак. */
  animated?: boolean;
  title?: string;
};

/**
 * Знакът на фондацията — отворен квадрат: четири черти, разместени в ротация,
 * така че квадратът никога не се затваря. Геометрията е същата като в
 * public/brand/jsf-znak.svg, но тук е вграден код, за да можем да го анимираме.
 */
export default function OpenSquare({
  className,
  animated = false,
  title,
}: Props) {
  return (
    <svg
      viewBox="0 0 54 54"
      className={className}
      role={title ? "img" : "presentation"}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      data-animated={animated ? "true" : undefined}
    >
      <g transform="translate(3,3)">
        <g
          fill="none"
          stroke="currentColor"
          strokeWidth="6"
          strokeLinecap="round"
          className="open-square-strokes"
        >
          <path d="M12,0 H48" pathLength={1} style={{ "--i": 0 } as React.CSSProperties} />
          <path d="M48,12 V48" pathLength={1} style={{ "--i": 1 } as React.CSSProperties} />
          <path d="M36,48 H0" pathLength={1} style={{ "--i": 2 } as React.CSSProperties} />
          <path d="M0,36 V0" pathLength={1} style={{ "--i": 3 } as React.CSSProperties} />
        </g>
        <rect
          x="13.44"
          y="13.44"
          width="21.12"
          height="21.12"
          rx="3.5904"
          fill="var(--color-signal)"
          className="open-square-core"
        />
      </g>
    </svg>
  );
}

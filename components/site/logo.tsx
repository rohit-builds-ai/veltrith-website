type LogoProps = {
  className?: string;
  fixed?: boolean;
  size?: number;
  variant?: "mark" | "wordmark";
};

export function Logo({
  className = "",
  fixed = false,
  size = 32,
  variant = "wordmark"
}: LogoProps) {
  const mark = (
    <span
      className={`logo-mark ${className}`.trim()}
      data-fixed={fixed ? "true" : "false"}
      style={{ width: size, height: size }}
    >
      <svg
        viewBox="0 0 256 256"
        width={size * 0.62}
        height={size * 0.62}
        role={variant === "mark" ? "img" : undefined}
        aria-hidden={variant === "mark" ? undefined : true}
        focusable="false"
      >
        {variant === "mark" ? <title>Veltrith</title> : null}
        <g transform="translate(30.34 27.78) scale(0.763)" fill="currentColor">
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M24 38H68L128 142H188L232 38L128 218ZM104 154H152V190H104Z"
          />
        </g>
      </svg>
    </span>
  );

  if (variant === "mark") return mark;

  return (
    <span className="inline-flex items-center gap-2.5">
      {mark}
      <span className="logo-word">Veltrith</span>
    </span>
  );
}

export function BrandMark({ className, title }: { className?: string; title?: string }) {
  return (
    <svg
      viewBox="0 0 256 256"
      className={className}
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      focusable="false"
    >
      {title ? <title>{title}</title> : null}
      <g transform="translate(30.34 27.78) scale(0.763)" fill="currentColor">
        <path
          fill="currentColor"
          fillRule="evenodd"
          d="M24 38H68L128 142H188L232 38L128 218ZM104 154H152V190H104Z"
        />
      </g>
    </svg>
  );
}

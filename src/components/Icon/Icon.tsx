type IconProps = {
  name: string;
  width?: number;
  height?: number;
  className?: string;
};

export default function Icon({
  name,
  width = 20,
  height = 20,
  className,
}: IconProps) {
  return (
    <svg width={width} height={height} className={className} aria-hidden="true">
      <use href={`/svg/sprite.svg#icon-${name}`} />
    </svg>
  );
}

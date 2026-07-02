type Props = {
  src: string;
  className?: string;
  alt?: string;
};

export default function Logo({
  src,
  className = 'h-12 w-auto',
  alt = 'Apna Islamabad Homes — Trust | Invest | Grow',
}: Props) {
  return (
    <img
      src={src}
      alt={alt}
      className={`block object-contain ${className}`}
      loading="lazy"
    />
  );
}

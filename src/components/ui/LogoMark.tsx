import Image from "next/image";

type LogoMarkProps = {
  /** "full" = badge + tagline (960×960), for spacious placements like the hero.
   *  "mark" = badge only (760×500), for compact placements like the header/footer. */
  variant?: "full" | "mark";
  className?: string;
  shine?: boolean;
  priority?: boolean;
};

const sources = {
  full: { src: "/logo.jpg", width: 960, height: 960 },
  mark: { src: "/logo-mark.png", width: 760, height: 500 },
};

export function LogoMark({ variant = "full", className = "", shine = false, priority = false }: LogoMarkProps) {
  const { src, width, height } = sources[variant];

  return (
    <div className={`${shine ? "logo-shine" : ""} ${className}`}>
      <Image
        src={src}
        alt="Nutrition Suprême — la référence depuis 2005"
        width={width}
        height={height}
        priority={priority}
        className="w-full h-auto"
      />
    </div>
  );
}

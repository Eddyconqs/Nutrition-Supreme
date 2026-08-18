import Image from "next/image";

export function LogoMark({ className = "" }: { className?: string }) {
  return (
    <div className={`logo-shine ${className}`}>
      <Image
        src="/logo.jpg"
        alt="Nutrition Suprême — la référence depuis 2005"
        width={960}
        height={960}
        priority
        className="w-full h-auto"
      />
    </div>
  );
}

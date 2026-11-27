import Image from "next/image";

type BrandProps = {
  logo: string;
  logoAlt: string;
};

export default function Brand({ logo, logoAlt }: BrandProps) {
  return (
    <a
      href="#home"
      aria-label={logoAlt}
      className="shrink-0 rounded-sm outline-none transition-opacity hover:opacity-85 focus-visible:ring-2 focus-visible:ring-[#b7882e] focus-visible:ring-offset-4"
    >
      <Image
        src={logo}
        alt={logoAlt}
        width={2138}
        height={835}
        priority
        className="h-auto w-[190px] sm:w-[220px] lg:w-[248px]"
      />
    </a>
  );
}

import Image from "next/image";

export function HBLogo({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <Image
      src="/hb-logo.png"
      alt="Harsh Bhayani Logo"
      width={72}
      height={72}
      priority
      className={`rounded-full object-cover ${className}`}
    />
  );
}

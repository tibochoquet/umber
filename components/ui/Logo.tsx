import Image from "next/image";

interface Props {
  className?: string;
}

// Cropped from the real logo lockup, cream extracted onto a transparent
// background so it drops cleanly onto the dark theme — see
// source-material/brand/ for the original full lockup and the crop.
export default function Logo({ className = "" }: Props) {
  return (
    <Image
      src="/assets/logo-mark.png"
      alt=""
      aria-hidden="true"
      width={444}
      height={459}
      className={`object-contain ${className}`}
    />
  );
}

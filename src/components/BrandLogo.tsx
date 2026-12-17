import { Link } from "react-router-dom";

type BrandLogoProps = {
  className?: string;
  onDarkBackground?: boolean;
};

export default function BrandLogo({ className = "", onDarkBackground = false }: BrandLogoProps) {
  return (
    <Link to="/" aria-label="codalink home" className="inline-flex shrink-0 items-center">
      <img
        src="/codalink-logo.webp"
        alt=""
        className={`${className} ${onDarkBackground ? "hidden" : "block dark:hidden"}`}
      />
      <img
        src="/codalink-logo-dark.png"
        alt=""
        className={`${className} ${onDarkBackground ? "block" : "hidden dark:block"}`}
      />
    </Link>
  );
}

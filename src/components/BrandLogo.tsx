import { Link } from "react-router-dom";

type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link to="/" aria-label="codalink home" className="inline-flex shrink-0 items-center">
      <img src="/codalink-logo.webp" alt="" className={`${className} dark:hidden`} />
      <img src="/codalink-logo-dark.png" alt="" className={`${className} hidden dark:block`} />
    </Link>
  );
}

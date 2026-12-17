import { Link } from "react-router-dom";

type BrandLogoProps = {
  className?: string;
};

export default function BrandLogo({ className = "" }: BrandLogoProps) {
  return (
    <Link to="/" aria-label="codalink home" className="inline-flex shrink-0 items-center">
      <picture>
        <source srcSet="/codalink-logo.webp" type="image/webp" />
        <img src="/codalink-logo.png" alt="" className={className} />
      </picture>
    </Link>
  );
}

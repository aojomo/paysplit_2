import Image from 'next/image';
import Link from 'next/link';

/** Landing-page logo variant for links displayed on light application surfaces. */
export function BrandLogoLink({
  href,
  className = '',
}: {
  href: string;
  className?: string;
}) {
  return (
    <Link
      aria-label="PaySplit"
      className={`inline-flex shrink-0 items-center ${className}`}
      href={href}
    >
      <Image
        alt="PaySplit"
        className="h-4 w-32 object-contain sm:h-5 sm:w-40"
        height={30}
        src="/icons/logo-dark.svg"
        width={240}
      />
    </Link>
  );
}

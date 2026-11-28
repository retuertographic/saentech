import Link from "next/link";
import { ArrowIcon, FacebookIcon, InstagramIcon, LinkedinIcon, XIcon } from "./icons";
import { socialLinks } from "./links";

const socialIcons = {
  facebook: FacebookIcon,
  x: XIcon,
  instagram: InstagramIcon,
  linkedin: LinkedinIcon,
};

export function SocialIcons({ className = "" }: { className?: string }) {
  return (
    <ul className={`st-social ${className}`}>
      {socialLinks.map((s) => {
        const Icon = socialIcons[s.icon];
        return (
          <li key={s.label}>
            <a href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <Icon />
            </a>
          </li>
        );
      })}
    </ul>
  );
}

type CtaProps = {
  href: string;
  label: string;
  variant?: "navy" | "lime";
  small?: boolean;
  external?: boolean;
};

export function CircleCta({ href, label, variant = "lime", small, external }: CtaProps) {
  const className = `st-cta st-cta--${variant}${small ? " st-cta--small" : ""}`;
  const content = (
    <>
      <span>{label}</span>
      <ArrowIcon />
    </>
  );
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }
  return (
    <a href={href} className={className} {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
      {content}
    </a>
  );
}

import Link from "next/link";

import { BRAND } from "@/lib/constants/brand";
import { FOOTER_LINKS } from "@/lib/constants/nav";
import { NewsletterForm } from "@/components/sections/newsletter-form";
import {
  InstagramIcon,
  PinterestIcon,
  TikTokIcon,
} from "@/components/shared/social-icons";

export function Footer() {
  return (
    <footer className="relative z-10 mt-32 border-t border-line bg-bg-soft text-cream-dim">
      <div className="container-page py-20">
        <div className="grid gap-16 lg:grid-cols-[1.5fr_1fr_1fr_1fr_1fr]">
          <div>
            <Link
              href="/"
              className="inline-block text-script -rotate-3 text-4xl text-cream"
              aria-label="MARES — domů"
            >
              MARES
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed">
              {BRAND.tagline} Udržitelná streetwear značka z Prahy. Reversibilní
              mikiny z recyklované bavlny, vyrobené v Portugalsku.
            </p>

            <div className="mt-6 max-w-sm">
              <p className="text-eyebrow mb-3">Newsletter</p>
              <NewsletterForm variant="footer" />
            </div>
          </div>

          <FooterColumn title="Shop" links={FOOTER_LINKS.shop} />
          <FooterColumn title="Značka" links={FOOTER_LINKS.brand} />
          <FooterColumn title="Pomoc" links={FOOTER_LINKS.help} />
          <FooterColumn title="Právní" links={FOOTER_LINKS.legal} />
        </div>

        <div className="mt-16 flex flex-col-reverse items-start justify-between gap-6 border-t border-line pt-6 md:flex-row md:items-center">
          <p className="text-xs">
            © {new Date().getFullYear()} {BRAND.name}. Postaveno v {BRAND.city}.
          </p>
          <div className="flex items-center gap-5">
            <Link
              href={BRAND.socials.instagram}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MARES na Instagramu"
              className="text-cream-dim transition-colors hover:text-cream"
            >
              <InstagramIcon className="h-4 w-4" />
            </Link>
            <Link
              href={BRAND.socials.tiktok}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MARES na TikToku"
              className="text-cream-dim transition-colors hover:text-cream"
            >
              <TikTokIcon className="h-4 w-4" />
            </Link>
            <Link
              href={BRAND.socials.pinterest}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="MARES na Pinterestu"
              className="text-cream-dim transition-colors hover:text-cream"
            >
              <PinterestIcon className="h-4 w-4" />
            </Link>
            <Link
              href={`mailto:${BRAND.email}`}
              className="text-xs uppercase tracking-[0.22em] hover:text-cream"
            >
              {BRAND.email}
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

type ColumnProps = {
  title: string;
  links: ReadonlyArray<{ label: string; href: string }>;
};

function FooterColumn({ title, links }: ColumnProps) {
  return (
    <div>
      <p className="text-eyebrow mb-4">{title}</p>
      <ul className="flex flex-col gap-2.5 text-sm">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-cream-dim transition-colors hover:text-cream"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

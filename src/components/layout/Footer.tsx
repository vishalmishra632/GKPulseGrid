import Link from "next/link";
import { Mail, Phone } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { GlowDivider } from "@/components/ui/GlowDivider";
import { Logo } from "@/components/ui/Logo";
import { company } from "@/content/company";
import { footerNav, socialLinks } from "@/content/navigation";

/** Site footer: brand blurb, link columns, contact details, and social links. */
export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-border bg-surface/30">
      <Container className="py-16">
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-[1.5fr_1.3fr_1fr_1.3fr]">
          <div className="flex flex-col gap-4">
            <Logo />
            <p className="max-w-xs text-sm text-muted">{company.description}</p>
          </div>

          {footerNav.map((group) => (
            <div key={group.title} className="flex flex-col gap-3">
              <h3 className="text-sm font-semibold text-foreground">{group.title}</h3>
              <ul className="flex flex-col gap-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex min-h-6 w-fit items-center text-sm text-muted transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="flex flex-col gap-3">
            <h3 className="text-sm font-semibold text-foreground">Get in touch</h3>
            <a
              href={`mailto:${company.email}`}
              className="inline-flex w-fit items-center gap-2 py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Mail className="size-4 shrink-0 text-accent" aria-hidden />
              <span className="break-all">{company.email}</span>
            </a>
            <a
              href={`tel:${company.phone.replace(/[^\d+]/g, "")}`}
              className="inline-flex w-fit items-center gap-2 py-1 text-sm text-muted transition-colors hover:text-foreground"
            >
              <Phone className="size-4 shrink-0 text-accent" aria-hidden />
              {company.phone}
            </a>
            <p className="text-sm text-muted">{company.serviceArea}</p>
          </div>
        </div>

        <GlowDivider className="my-10" />

        <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
          <p className="text-xs text-muted">
            © {year} {company.name}. All rights reserved.
          </p>
          <div className="flex items-center gap-3">
            {socialLinks.map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={social.label}
                className={`inline-flex size-11 items-center justify-center rounded-full text-white shadow-md ring-1 ring-inset ring-white/25 transition-[transform,box-shadow] duration-[var(--duration-base)] ease-[var(--ease-out-expo)] hover:-translate-y-1 hover:shadow-lg ${social.chip}`}
              >
                <social.icon className="size-[19px]" />
              </a>
            ))}
          </div>
        </div>
      </Container>
    </footer>
  );
}

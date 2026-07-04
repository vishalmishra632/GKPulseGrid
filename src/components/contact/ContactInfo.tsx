import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { WhatsAppIcon } from "@/components/ui/brand-icons";
import { company } from "@/content/company";
import {
  contactChannels,
  contactHoursIcon as HoursIcon,
  contactReassurance,
} from "@/content/contact";
import { whatsappChatUrl } from "@/lib/whatsapp/link";

/** The business-details sidebar beside the form: how to reach us, hours, the
 *  reassurance that turns a visitor into an enquiry, and a WhatsApp shortcut. */
export function ContactInfo() {
  const whatsappUrl = whatsappChatUrl();

  return (
    <div className="flex flex-col gap-6">
      <Card className="flex flex-col gap-6">
        <h2 className="font-display text-h3 font-semibold text-foreground">Reach us directly</h2>

        <ul className="flex flex-col gap-4">
          {contactChannels.map((channel) => {
            const Icon = channel.icon;
            return (
              <li key={channel.label} className="flex items-start gap-3">
                <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
                  <Icon className="size-4" aria-hidden />
                </span>
                <div className="flex flex-col">
                  <span className="text-xs uppercase tracking-widest text-muted">{channel.label}</span>
                  {channel.href ? (
                    <a
                      href={channel.href}
                      className="font-medium text-foreground transition-colors hover:text-accent focus-visible:text-accent focus-visible:outline-none"
                    >
                      {channel.value}
                    </a>
                  ) : (
                    <span className="font-medium text-foreground">{channel.value}</span>
                  )}
                </div>
              </li>
            );
          })}

          <li className="flex items-start gap-3">
            <span className="mt-0.5 inline-flex size-9 shrink-0 items-center justify-center rounded-lg border border-accent/20 bg-accent/10 text-accent">
              <HoursIcon className="size-4" aria-hidden />
            </span>
            <div className="flex flex-col gap-1">
              <span className="text-xs uppercase tracking-widest text-muted">Hours</span>
              <dl className="flex flex-col gap-0.5">
                {company.hours.map((slot) => (
                  <div key={slot.days} className="flex justify-between gap-6 text-sm">
                    <dt className="text-muted">{slot.days}</dt>
                    <dd className="font-medium text-foreground">{slot.time}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </li>
        </ul>

        {whatsappUrl ? (
          <Button href={whatsappUrl} target="_blank" rel="noopener noreferrer" variant="outline" fullWidth>
            <span className="inline-flex items-center gap-2">
              <WhatsAppIcon className="size-4" />
              Chat on WhatsApp
            </span>
          </Button>
        ) : null}
      </Card>

      <Card className="flex flex-col gap-5">
        {contactReassurance.map((point) => {
          const Icon = point.icon;
          return (
            <div key={point.title} className="flex items-start gap-3">
              <Icon className="mt-0.5 size-5 shrink-0 text-accent" aria-hidden />
              <div className="flex flex-col gap-1">
                <p className="font-medium text-foreground">{point.title}</p>
                <p className="text-sm text-muted">{point.body}</p>
              </div>
            </div>
          );
        })}
      </Card>
    </div>
  );
}

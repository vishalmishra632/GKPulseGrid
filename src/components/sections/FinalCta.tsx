import { ArrowRight, Phone } from "lucide-react";
import { Magnetic } from "@/components/motion/Magnetic";
import { Button } from "@/components/ui/Button";
import { CallToActionBand } from "./CallToActionBand";
import { finalCta } from "@/content/home";

/** Homepage closing call-to-action, anchored at #contact. */
export function FinalCta() {
  return (
    <CallToActionBand
      id="contact"
      title={finalCta.title}
      titleAccent={finalCta.titleAccent}
      body={finalCta.body}
    >
      <Magnetic>
        <Button href={finalCta.primaryCta.href} size="lg" rightIcon={ArrowRight}>
          {finalCta.primaryCta.label}
        </Button>
      </Magnetic>
      <Button href={finalCta.secondaryCta.href} size="lg" variant="secondary" leftIcon={Phone}>
        {finalCta.secondaryCta.label}
      </Button>
    </CallToActionBand>
  );
}

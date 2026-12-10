import { Mail, Phone } from "lucide-react";
import InquiryForm from "@/components/InquiryForm";
import { Eyebrow, Photo } from "@/components/site/ui";
import { EMAIL, TELEFON, TEL_HREF } from "@/lib/site";
import { PHOTOS } from "@/lib/photos";

export default function ContactSection({
  eyebrow = "Povpraševanje",
  title,
  text,
  intro,
  note,
  id = "kontakt",
  defaultService,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  text: string;
  intro: string;
  note: string;
  id?: string;
  defaultService?: string;
}) {
  return (
    <section id={id} className="frame-section" aria-labelledby={`${id}-title`}>
      <div className="frame contact__frame">
        <div className="cover-media">
          <Photo
            src={PHOTOS.cabinetDark}
            alt=""
            source="illustration"
            subject="electrical cabinets"
            sizes="100vw"
          />
        </div>
        <div className="wrap contact__inner">
          <div className="contact__copy">
            <Eyebrow>{eyebrow}</Eyebrow>
            <h2 id={`${id}-title`} className="h2">
              {title}
            </h2>
            <p>{text}</p>
            <div className="contact__lines">
              <a href={`mailto:${EMAIL}`}>
                <Mail size={18} aria-hidden="true" />
                <span>{EMAIL}</span>
              </a>
              <a href={TEL_HREF}>
                <Phone size={18} aria-hidden="true" />
                <span>{TELEFON}</span>
              </a>
            </div>
          </div>
          <InquiryForm intro={intro} note={note} defaultService={defaultService} />
        </div>
      </div>
    </section>
  );
}

export function CtaBar({ ctaHref }: { ctaHref: string }) {
  return (
    <div className="cta-bar">
      <a href={TEL_HREF}>Pokliči</a>
      <a href={ctaHref}>Povpraševanje</a>
    </div>
  );
}

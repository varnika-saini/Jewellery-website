import type { Metadata } from "next";
import ContactForm from "@/components/ContactForm";

export const metadata: Metadata = {
  title: "Contact",
  description:
    "Get in touch with Fioree Jewellery. We'd love to hear from you about orders, custom pieces and more.",
};

export default function ContactPage() {
  return (
    <div className="container-page py-12 sm:py-16">
      <header className="mb-10 text-center">
        <h1 className="section-title">Get in touch</h1>
        <p className="mx-auto mt-3 max-w-xl text-muted">
          Questions about an order or a custom piece? We&apos;d love to hear
          from you.
        </p>
      </header>

      <div className="grid gap-10 lg:grid-cols-2">
        <div className="space-y-6">
          <ContactInfo
            label="Email"
            value="hello@fioree.example"
            href="mailto:hello@fioree.example"
          />
          <ContactInfo
            label="Phone"
            value="+91 00000 00000"
            href="tel:+910000000000"
          />
          <ContactInfo label="Hours" value="Mon–Sat, 10am – 6pm IST" />
          <div className="rounded-2xl bg-blush/50 p-6">
            <h3 className="font-serif text-lg text-rose-gold">
              Custom orders
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted">
              Looking for something special? We make custom pieces for weddings,
              gifts and everything in between. Send us a message and let&apos;s
              create something beautiful together.
            </p>
          </div>
        </div>

        <ContactForm />
      </div>
    </div>
  );
}

function ContactInfo({
  label,
  value,
  href,
}: {
  label: string;
  value: string;
  href?: string;
}) {
  return (
    <div>
      <p className="text-sm font-semibold uppercase tracking-wide text-rose-gold">
        {label}
      </p>
      {href ? (
        <a
          href={href}
          className="mt-1 block text-lg text-ink transition hover:text-rose-gold"
        >
          {value}
        </a>
      ) : (
        <p className="mt-1 text-lg text-ink">{value}</p>
      )}
    </div>
  );
}

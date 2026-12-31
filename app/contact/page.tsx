import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "@/components/ContactForm";
import { CONTACT_INFO } from "@/data/content";
import { ROUTES } from "@/lib/routes";

export const metadata: Metadata = {
  title: "Contact Us | Social Enterprise Ethiopia",
  description:
    "Contact Social Enterprise Ethiopia for help with membership, applications, payments, certificates, events, and platform support.",
};

type ContactIconName = "email" | "phone" | "location" | "hours";

function ContactIcon({ name }: { name: ContactIconName }) {
  const props = {
    className: "h-5 w-5",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  if (name === "email") return <svg {...props}><path d="M3.75 6.75A2.25 2.25 0 0 1 6 4.5h12a2.25 2.25 0 0 1 2.25 2.25v10.5A2.25 2.25 0 0 1 18 19.5H6a2.25 2.25 0 0 1-2.25-2.25V6.75Z" /><path d="m4.5 6 7.5 6 7.5-6" /></svg>;
  if (name === "phone") return <svg {...props}><path d="M5.25 3.75h3l1.5 4.5-2.25 1.5a15 15 0 0 0 6.75 6.75l1.5-2.25 4.5 1.5v3A1.5 1.5 0 0 1 18.75 20.25C10.25 19.75 4.25 13.75 3.75 5.25a1.5 1.5 0 0 1 1.5-1.5Z" /></svg>;
  if (name === "location") return <svg {...props}><path d="M19.5 10.25c0 5.25-7.5 10-7.5 10s-7.5-4.75-7.5-10a7.5 7.5 0 1 1 15 0Z" /><circle cx="12" cy="10" r="2.5" /></svg>;
  return <svg {...props}><circle cx="12" cy="12" r="8.75" /><path d="M12 7v5l3.25 2" /></svg>;
}

const faqs = [
  {
    question: "How do I start a membership application?",
    answer: (
      <>
        Visit the <Link href={ROUTES.MEMBERSHIP} className="font-semibold text-[#163149] underline decoration-[#163149]/30 underline-offset-2 hover:decoration-[#163149]">membership selection page</Link>, choose the category and membership type that fits, and continue to the application form.
      </>
    ),
  },
  {
    question: "How can I ask about a payment or payment confirmation?",
    answer: "Choose “Payment Issues” in the form and include your application ID, payment date, and transaction reference if available. You may attach a receipt after hiding full card or bank details. Never send a PIN, password, or full payment card number.",
  },
  {
    question: "How do I ask about membership verification?",
    answer: "Select “Membership & Certificates” and include your membership or application ID so the team can understand which application you mean. The form does not promise a processing time; SEE can provide guidance after reviewing your inquiry.",
  },
  {
    question: "What should I include in a certificate inquiry?",
    answer: "Tell us whether your question is about a certificate, its details, or accessing it, and include the related membership or application ID if you have one.",
  },
  {
    question: "What information helps with technical issues?",
    answer: "Describe what you were trying to do, what happened, and which device and browser you used. A screenshot can help, but please remove passwords, private account details, and payment credentials first.",
  },
];

const contactCards: {
  title: string;
  icon: ContactIconName;
  value: string;
  detail: string;
  href?: string;
}[] = [
    {
      title: "Email Support",
      icon: "email",
      value: CONTACT_INFO.email,
      detail: "For applications, membership questions, and general support.",
      href: CONTACT_INFO.emailHref,
    },
    {
      title: "Phone Support",
      icon: "phone",
      value: CONTACT_INFO.phone,
      detail: "Call the SEE team using the contact number listed here.",
      href: CONTACT_INFO.phoneHref,
    },
    {
      title: "Office Location",
      icon: "location",
      value: "Location details are not listed here.",
      detail: "Please use the verified email or phone contacts for assistance.",
    },
    {
      title: "Working Hours",
      icon: "hours",
      value: "Hours are not currently published.",
      detail: "Contact SEE directly to confirm availability.",
    },
  ];

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-white">
      <section className="border-b border-line bg-surface py-14 sm:py-20">
        <div className="site-container">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-accent">
              SEE Membership Support
            </p>
            <h1 className="mt-2 text-3xl font-bold leading-tight text-primary sm:text-4xl lg:text-5xl">
              How can we help you?
            </h1>
            <p className="mt-4 text-base leading-relaxed text-foreground/80 sm:text-lg">
              Whether you are a prospective member, an existing member, or a visitor, we are here to assist you with membership applications, payments, events, and navigating the platform. Please get in touch with us if you need assistance.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a href="#contact-form" className="btn-primary px-6 py-3">
                Send us a message
                <span aria-hidden="true">↓</span>
              </a>
              <a href={CONTACT_INFO.emailHref} className="btn-outline px-5 py-3">
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-details-heading" className="site-container py-14 sm:py-16">
        <div className="mb-8 max-w-2xl">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Get in touch</p>
          <h2 id="contact-details-heading" className="section-title mt-2">Contact information</h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/75">Use the published contact details below, or send a message through the form.</p>
        </div>
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => {
            const content = (
              <>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-muted text-primary transition-colors group-hover:bg-primary group-hover:text-white">
                  <ContactIcon name={card.icon} />
                </span>
                <h3 className="mt-5 text-base font-semibold text-primary">{card.title}</h3>
                <p className="mt-1.5 break-words text-sm font-medium text-foreground">{card.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-foreground/70">{card.detail}</p>
              </>
            );
            return card.href ? (
              <a key={card.title} href={card.href} className="card card-interactive group p-6 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                {content}
              </a>
            ) : (
              <article key={card.title} className="card p-6">
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="border-y border-line bg-surface py-14 sm:py-16">
        <div className="site-container grid grid-cols-1 items-start gap-8 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,.8fr)] lg:gap-10">
          <div id="contact-form" className="card scroll-mt-24">
            <div className="mb-7">
              <p className="text-xs font-semibold uppercase tracking-wider text-accent">Send an inquiry</p>
              <h2 id="contact-form-heading" className="mt-2 text-2xl font-semibold text-primary sm:text-3xl">How can we help?</h2>
              <p className="mt-2 text-sm leading-relaxed text-foreground/75">Share a few details and the SEE team can understand what you need.</p>
            </div>
            <ContactForm />
          </div>

          <aside className="rounded-2xl border border-line bg-white p-6 sm:p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg bg-muted text-primary" aria-hidden="true">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M9.1 9a3 3 0 1 1 5.35 1.65c-1.1.7-2.45 1.35-2.45 3.1M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" /></svg>
            </span>
            <h2 className="mt-4 text-xl font-semibold text-primary">A few helpful details</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-foreground/80">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Choose the topic that best matches your question.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Include an application ID when asking about a submitted application.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />Attach a relevant screenshot or receipt only after removing private payment details.</li>
            </ul>
            <div className="mt-6 border-t border-line pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-foreground/60">Prefer email?</p>
              <a href={CONTACT_INFO.emailHref} className="mt-1 inline-flex break-all text-sm font-semibold text-primary underline decoration-primary/30 underline-offset-4 hover:decoration-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary">
                {CONTACT_INFO.email}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="contact-faq-heading" className="mx-auto max-w-4xl px-5 py-14 sm:px-6 sm:py-16">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-accent">Quick answers</p>
          <h2 id="contact-faq-heading" className="section-title mt-2">Frequently asked questions</h2>
          <p className="mt-2 text-base leading-relaxed text-foreground/75">A few details that may help before you send your inquiry.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-xl border border-line bg-white open:border-primary/30">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-4 text-left text-sm font-semibold text-primary outline-none transition-colors hover:bg-surface focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary sm:text-base">
                <span className="flex items-start gap-3"><span className="pt-0.5 text-xs font-semibold text-accent tabular-nums">0{index + 1}</span>{faq.question}</span>
                <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-lg bg-muted text-primary transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-line px-5 pb-5 pt-4 text-sm leading-relaxed text-foreground/80 sm:pl-12">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="site-container pb-16 sm:pb-20">
        <div className="rounded-2xl bg-primary p-8 text-white sm:p-10">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-2xl">
              <h2 className="text-2xl font-semibold text-white sm:text-3xl">Having difficulty with the SEE platform?</h2>
              <p className="mt-3 text-base leading-relaxed text-white/80">
                SEE welcomes questions about platform access, membership services, payments, registration, events, certificates, and general assistance. Tell us what you are trying to do and where you got stuck.
              </p>
            </div>
            <a href={CONTACT_INFO.emailHref} className="btn-light shrink-0">
              Email SEE Support <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

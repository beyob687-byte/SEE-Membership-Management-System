import type { Metadata } from "next";
import Link from "next/link";
import ContactForm from "../../components/ContactForm";
import { CONTACT_INFO } from "../../data/content";
import { ROUTES } from "../../lib/routes";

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
        Visit the <Link href={ROUTES.MEMBERSHIP} className="font-semibold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-2 hover:decoration-[#007a6e]">membership selection page</Link>, choose the category and membership type that fits, and continue to the application form.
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
      <section className="relative isolate overflow-hidden border-b border-slate-200/70 bg-[radial-gradient(ellipse_70%_65%_at_85%_15%,rgba(0,122,110,0.11),transparent_68%),linear-gradient(135deg,#fff_45%,#f7fbfa)]">
        <div aria-hidden="true" className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full border border-[#007a6e]/10 sm:h-[28rem] sm:w-[28rem]" />
        <div aria-hidden="true" className="pointer-events-none absolute right-12 top-12 h-52 w-52 rounded-full border border-[#16324f]/[0.06] sm:right-28 sm:top-16 sm:h-72 sm:w-72" />
        <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-14 sm:px-6 sm:py-20 lg:grid-cols-[1.15fr_.85fr] lg:gap-14 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#007a6e]/20 bg-white/80 px-3 py-1.5 text-xs font-semibold text-[#007a6e] shadow-sm">
              <span className="h-2 w-2 rounded-full bg-[#007a6e]" aria-hidden="true" />
              Social Enterprise Ethiopia support
            </span>
            <h1 className="mt-5 text-4xl font-extrabold leading-[1.1] tracking-tight text-[#16324f] sm:text-5xl lg:text-[3.5rem]">
              We&apos;re Here to Help
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
              Members, applicants, and visitors are welcome to contact SEE for help with membership, registration, payments, events, or using the platform.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href="#contact-form" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#007a6e] px-6 py-3 text-sm font-semibold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#006359] hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2">
                Send us a message
                <span aria-hidden="true">↓</span>
              </a>
              <a href={CONTACT_INFO.emailHref} className="inline-flex min-h-12 items-center justify-center rounded-xl border border-slate-300 bg-white/75 px-5 py-3 text-sm font-semibold text-[#16324f] transition hover:border-[#007a6e]/40 hover:text-[#007a6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2">
                {CONTACT_INFO.email}
              </a>
            </div>
          </div>

          <div className="relative mx-auto flex min-h-[17rem] w-full max-w-md items-center justify-center sm:min-h-[20rem]" aria-hidden="true">
            <div className="absolute h-56 w-56 rounded-full bg-[#007a6e]/[0.06] blur-2xl sm:h-72 sm:w-72" />
            <div className="relative grid h-44 w-44 place-items-center rounded-[2rem] border border-white bg-white/90 text-[#007a6e] shadow-[0_24px_70px_-28px_rgba(22,50,79,0.32)] sm:h-52 sm:w-52">
              <svg className="h-24 w-24 sm:h-28 sm:w-28" viewBox="0 0 120 120" fill="none">
                <path d="M18 37a13 13 0 0 1 13-13h58a13 13 0 0 1 13 13v37a13 13 0 0 1-13 13H51L31 103V87a13 13 0 0 1-13-13V37Z" fill="#F0F8F7" stroke="#007A6E" strokeWidth="3" strokeLinejoin="round" />
                <path d="m33 42 27 21 27-21" stroke="#16324F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M33 77h25M67 77h20" stroke="#007A6E" strokeWidth="4" strokeLinecap="round" />
                <circle cx="92" cy="27" r="13" fill="#16324F" />
                <path d="M92 21v7m0 5h.01" stroke="white" strokeWidth="2.5" strokeLinecap="round" />
              </svg>
              <span className="absolute -bottom-4 -right-7 rounded-xl border border-slate-100 bg-white px-4 py-2.5 text-xs font-semibold text-[#16324f] shadow-lg shadow-slate-900/10 sm:-right-10">
                Here when you need us
              </span>
            </div>
            <span className="absolute left-[8%] top-[19%] h-3 w-3 rounded-full bg-[#007a6e]/35" />
            <span className="absolute bottom-[18%] right-[12%] h-2 w-2 rounded-full bg-[#16324f]/25" />
          </div>
        </div>
      </section>

      <section aria-labelledby="contact-details-heading" className="mx-auto max-w-7xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 lg:py-20">
        <div className="mb-8 max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">Get in touch</span>
          <h2 id="contact-details-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-[#16324f] sm:text-3xl">Contact information</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">Use the published contact details below, or send a message through the form.</p>
        </div>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {contactCards.map((card) => {
            const content = (
              <>
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#f0f8f7] text-[#007a6e] transition-colors group-hover:bg-[#007a6e] group-hover:text-white">
                  <ContactIcon name={card.icon} />
                </span>
                <h3 className="mt-5 text-base font-bold text-[#16324f]">{card.title}</h3>
                <p className="mt-1.5 break-words text-sm font-semibold text-slate-800">{card.value}</p>
                <p className="mt-2 text-sm leading-relaxed text-slate-500">{card.detail}</p>
              </>
            );
            return card.href ? (
              <a key={card.title} href={card.href} className="group rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-1 hover:border-[#007a6e]/35 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e] focus-visible:ring-offset-2 sm:p-6">
                {content}
              </a>
            ) : (
              <article key={card.title} className="rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-6">
                {content}
              </article>
            );
          })}
        </div>
      </section>

      <section aria-labelledby="contact-form-heading" className="border-y border-slate-200/70 bg-slate-50/70">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-start gap-8 px-4 py-14 sm:px-6 sm:py-18 lg:grid-cols-[minmax(0,1.2fr)_minmax(18rem,.8fr)] lg:gap-12 lg:px-8 lg:py-20">
          <div id="contact-form" className="scroll-mt-24 rounded-2xl border border-slate-200/80 bg-white p-5 shadow-sm sm:p-8 lg:p-9">
            <div className="mb-7">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">Send an inquiry</span>
              <h2 id="contact-form-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-[#16324f] sm:text-3xl">How can we help?</h2>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">Share a few details and the SEE team can understand what you need.</p>
            </div>
            <ContactForm />
          </div>

          <aside className="rounded-2xl border border-[#007a6e]/15 bg-[#f0f8f7]/70 p-5 sm:p-7">
            <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-white text-[#007a6e] shadow-sm" aria-hidden="true">
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8"><path strokeLinecap="round" strokeLinejoin="round" d="M12 18h.01M9.1 9a3 3 0 1 1 5.35 1.65c-1.1.7-2.45 1.35-2.45 3.1M12 22a10 10 0 1 0 0-20 10 10 0 0 0 0 20Z" /></svg>
            </span>
            <h2 className="mt-4 text-xl font-bold tracking-tight text-[#16324f]">A few helpful details</h2>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-slate-700">
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007a6e]" />Choose the topic that best matches your question.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007a6e]" />Include an application ID when asking about a submitted application.</li>
              <li className="flex gap-3"><span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#007a6e]" />Attach a relevant screenshot or receipt only after removing private payment details.</li>
            </ul>
            <div className="mt-6 border-t border-[#007a6e]/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-slate-500">Prefer email?</p>
              <a href={CONTACT_INFO.emailHref} className="mt-1 inline-flex break-all text-sm font-bold text-[#007a6e] underline decoration-[#007a6e]/30 underline-offset-4 hover:decoration-[#007a6e] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#007a6e]">
                {CONTACT_INFO.email}
              </a>
            </div>
          </aside>
        </div>
      </section>

      <section aria-labelledby="contact-faq-heading" className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18 lg:py-20">
        <div className="mx-auto mb-8 max-w-2xl text-center">
          <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#007a6e]">Quick answers</span>
          <h2 id="contact-faq-heading" className="mt-2 text-2xl font-extrabold tracking-tight text-[#16324f] sm:text-3xl">Frequently asked questions</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-600 sm:text-base">A few details that may help before you send your inquiry.</p>
        </div>
        <div className="space-y-3">
          {faqs.map((faq, index) => (
            <details key={faq.question} className="group rounded-xl border border-slate-200/80 bg-white shadow-sm open:border-[#007a6e]/25 open:shadow-md">
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-4 py-4 text-left text-sm font-semibold text-[#16324f] outline-none transition-colors hover:text-[#007a6e] focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#007a6e] sm:px-5 sm:text-base">
                <span className="flex items-start gap-3"><span className="pt-0.5 text-xs font-bold text-[#007a6e]">0{index + 1}</span>{faq.question}</span>
                <span aria-hidden="true" className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-[#f0f8f7] text-[#007a6e] transition-transform group-open:rotate-45">+</span>
              </summary>
              <div className="border-t border-slate-100 px-4 pb-5 pt-4 text-sm leading-relaxed text-slate-600 sm:px-5 sm:pl-12">
                {faq.answer}
              </div>
            </details>
          ))}
        </div>
      </section>

      <section className="px-4 pb-14 sm:px-6 sm:pb-20 lg:px-8">
        <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#16324f] px-6 py-9 text-white shadow-lg shadow-[#16324f]/10 sm:px-10 sm:py-12 lg:px-14">
          <div aria-hidden="true" className="pointer-events-none absolute -right-10 -top-24 h-64 w-64 rounded-full border border-white/10" />
          <div aria-hidden="true" className="pointer-events-none absolute -right-2 -top-16 h-48 w-48 rounded-full border border-[#72c8bd]/20" />
          <div className="relative flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
            <div className="max-w-3xl">
              <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#72c8bd]">Additional support</span>
              <h2 className="mt-2 text-2xl font-extrabold tracking-tight sm:text-3xl">Having difficulty with the SEE platform?</h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base">
                SEE welcomes questions about platform access, membership services, payments, registration, events, certificates, and general assistance. Tell us what you are trying to do and where you got stuck.
              </p>
            </div>
            <a href={CONTACT_INFO.emailHref} className="inline-flex min-h-12 shrink-0 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 text-sm font-bold text-[#16324f] transition hover:-translate-y-0.5 hover:bg-[#f0f8f7] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-[#16324f]">
              Email SEE Support <span aria-hidden="true">→</span>
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

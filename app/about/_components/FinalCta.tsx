import Link from 'next/link';
import { Container, Section } from './primitives';

export function FinalCta() {
  return (
    <Section bordered={false} className="bg-white py-16 sm:py-20">
      <Container>
        <div className="rounded-2xl bg-primary p-8 text-white sm:p-10">
          <h2 className="mb-3 text-2xl font-semibold text-white sm:text-3xl">
            Ready to be part of Social Enterprise Ethiopia?
          </h2>
          <p className="mb-0 max-w-2xl text-base leading-relaxed text-white/80">
            Register online and our team will review your application and reach out within 1–5
            business days.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <Link href="/register" className="btn-light">
              Register Now
            </Link>
            <Link href="/contact" className="btn-outline-light">
              Contact Us
            </Link>
          </div>
        </div>
      </Container>
    </Section>
  );
}

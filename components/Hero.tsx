import Link from "next/link";
import VerifyCard from "./VerifyCard";

export default function Hero() {
  return (
    <section className="bg-white py-16 sm:py-20 lg:py-24 overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Two-column layout on desktop, stacked on mobile */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Left Column: text side */}
          <div className="lg:col-span-7 flex flex-col items-start">
            {/* H1 */}
            <h1 className="hero-animate-1 text-3xl sm:text-4xl md:text-5xl lg:text-[52px] font-extrabold text-black tracking-tight leading-[1.15]">
              Empowering Social Enterprises in Ethiopia
            </h1>

            {/* Subtext */}
            <p className="hero-animate-2 mt-5 sm:mt-6 text-base sm:text-lg lg:text-xl text-gray-700 leading-relaxed max-w-2xl">
              Register your social enterprise, manage your membership, renew
              annually, and access your membership certificate — all in one
              secure platform.
            </p>

            {/* Button directly under subtext: "Register Your Enterprise" filled #007a6e */}
            <div className="hero-animate-3 mt-8 sm:mt-10">
              <Link
                href="/register"
                className="btn-primary text-base sm:text-lg px-7 py-3.5 rounded-xl shadow-md"
              >
                Register Your Enterprise
              </Link>
            </div>
          </div>

          {/* Right Column: Verify card side */}
          <div className="lg:col-span-5 w-full hero-animate-4">
            <VerifyCard />
          </div>
        </div>
      </div>
    </section>
  );
}

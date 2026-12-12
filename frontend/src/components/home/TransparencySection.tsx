
import { Check, ShieldCheck, Eye, HeartHandshake } from "lucide-react";

const promises = [
  "No payments. Donations are shared, not sold.",
  "One receiver receives the entire donation.",
  "Food quality is not automatically checked.",
  "In-app updates keep your rescue in view.",
];

export default function TransparencySection() {
  return (
    <section className="grid items-center gap-10 py-20 md:grid-cols-2 md:gap-16">

      <div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#39845B]">
          Our commitment
        </p>

        <h2 className="max-w-lg text-3xl font-bold leading-tight tracking-tight text-[#173C2B] sm:text-4xl">
          Built on clarity, not assumptions.
        </h2>

        <p className="mt-6 max-w-lg text-sm leading-7 text-[#829087]">
          Every donation has a visible history — from Posted to Completed.
          Contact details are shared only with the people involved in that
          rescue. We believe transparency makes food sharing more reliable.
        </p>

        <div className="mt-8 flex flex-wrap gap-5">
          <div className="flex items-center gap-2 text-xs font-medium text-[#526B5A]">
            <ShieldCheck size={18} className="text-[#39845B]" />
            Verified members
          </div>

          <div className="flex items-center gap-2 text-xs font-medium text-[#526B5A]">
            <Eye size={18} className="text-[#39845B]" />
            Transparent process
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#EDF0EA] bg-white p-6 shadow-sm sm:p-8">
        <div className="mb-7 flex items-center gap-3">
          <div className="rounded-xl bg-[#EAF3E6] p-3 text-[#1F5C3A]">
            <HeartHandshake size={24} />
          </div>

          <div>
            <h3 className="text-base font-bold text-[#1B3829]">
              Our promise to you
            </h3>
            <p className="text-xs text-[#829087]">
              What you can expect from ZeroWaste
            </p>
          </div>
        </div>

        <div className="space-y-5">
          {promises.map((promise) => (
            <div key={promise} className="flex items-start gap-3">
              <div className="mt-0.5 rounded-full bg-[#EAF3E6] p-1">
                <Check size={13} className="text-[#1F7A4D]" />
              </div>

              <p className="text-sm leading-6 text-[#56675D]">
                {promise}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

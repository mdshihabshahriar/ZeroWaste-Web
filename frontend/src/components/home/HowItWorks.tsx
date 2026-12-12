
import Link from "next/link";
import { ArrowRight, Utensils, Handshake, CheckCircle2 } from "lucide-react";

const steps = [
  {
    number: "01",
    title: "Post what you can share",
    description:
      "A verified donor adds food details, portions, pickup address and collection deadline.",
    tag: "For donors",
    icon: Utensils,
  },
  {
    number: "02",
    title: "Make the connection",
    description:
      "A volunteer accepts the pickup. One verified receiver requests the available donation.",
    tag: "For volunteers",
    icon: Handshake,
  },
  {
    number: "03",
    title: "Close the loop",
    description:
      "The volunteer delivers. The receiver confirms receipt, so everyone knows it arrived.",
    tag: "For receivers",
    icon: CheckCircle2,
  },
];

export default function HowItWorks() {
  return (
    <section className="py-20">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#39845B]">
        From extra to essential
      </p>

      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <h2 className="max-w-xl text-3xl font-bold tracking-tight text-[#173C2B] sm:text-4xl">
          Food rescue, without the guesswork.
        </h2>

        <Link
          href="/how-it-works"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#1F5C3A] hover:underline"
        >
          Explore the process
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="grid gap-4 md:grid-cols-3">
        {steps.map((step) => {
          const Icon = step.icon;

          return (
            <div
              key={step.number}
              className="group rounded-2xl border border-[#EDF0EA] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#B8D5BD] hover:shadow-xl hover:shadow-[#173C2B]/5"
            >
              <div className="flex items-center justify-between">
                <span className="text-2xl font-bold text-[#39845B]">
                  {step.number}
                </span>

                <div className="rounded-xl bg-[#EFF5ED] p-3 text-[#1F5C3A]">
                  <Icon size={21} />
                </div>
              </div>

              <h3 className="mt-7 text-base font-bold text-[#1B3829]">
                {step.title}
              </h3>

              <p className="mt-3 text-sm leading-6 text-[#829087]">
                {step.description}
              </p>

              <span className="mt-6 inline-block rounded-full bg-[#EFF5ED] px-3 py-1 text-[10px] font-semibold text-[#39724D]">
                {step.tag}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}

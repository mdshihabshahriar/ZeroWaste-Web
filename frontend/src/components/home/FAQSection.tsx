
import Link from "next/link";
import { ArrowRight, Plus } from "lucide-react";

const faqs = [
  {
    question: "Who needs verification?",
    answer:
      "Donors and receivers must be approved before posting or requesting food.",
  },
  {
    question: "Can I collect part of a donation?",
    answer:
      "No. A donation is allocated as a whole to one receiver.",
  },
  {
    question: "What happens if food is not collected in time?",
    answer:
      "Unaccepted Posted donations expire after the pickup deadline.",
  },
  {
    question: "Is food quality automatically checked?",
    answer:
      "No. Food quality is not automatically checked by the platform. Donors should provide accurate food details.",
  },
];

export default function FAQSection() {
  return (
    <section className="grid gap-10 py-16 md:grid-cols-2 md:gap-16">

      <div>
        <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#39845B]">
          Good to know
        </p>

        <h2 className="text-3xl font-bold tracking-tight text-[#173C2B] sm:text-4xl">
          A few things worth knowing.
        </h2>

        <p className="mt-5 max-w-sm text-sm leading-7 text-[#829087]">
          Here are some common questions about how food rescue works on
          ZeroWaste.
        </p>

        <Link
          href="/about"
          className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-[#1F5C3A] hover:underline"
        >
          Learn more about us
          <ArrowRight size={16} />
        </Link>
      </div>

      <div className="divide-y divide-[#E7EDE5]">
        {faqs.map((faq) => (
          <details key={faq.question} className="group py-5">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-bold text-[#244332]">
              {faq.question}

              <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[#EAF3E6] text-[#1F5C3A] transition-transform group-open:rotate-45">
                <Plus size={16} />
              </span>
            </summary>

            <p className="mt-4 pr-8 text-sm leading-7 text-[#829087]">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>

    </section>
  );
}

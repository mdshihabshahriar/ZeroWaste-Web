
import Link from "next/link";
import { ArrowRight, Leaf } from "lucide-react";

export default function CTASection() {
  return (
    <section className="pb-16 pt-8">
      <div className="relative overflow-hidden rounded-[22px] bg-[#173F2D] px-6 py-10 text-white shadow-xl shadow-[#173F2D]/10 sm:px-10 sm:py-12">

        <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#4D9C69]/20 blur-3xl" />

        <div className="relative flex flex-col items-start justify-between gap-7 sm:flex-row sm:items-center">

          <div>
            <div className="mb-3 flex items-center gap-2 text-[#A7DAB5]">
              <Leaf size={20} />

              <span className="text-[10px] font-bold uppercase tracking-[0.15em]">
                Be part of the change
              </span>
            </div>

            <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Good food deserves a destination.
            </h2>

            <p className="mt-3 text-sm text-white/60">
              Join ZeroWaste and be part of the next rescue.
            </p>
          </div>

          <Link
            href="/register"
            className="inline-flex shrink-0 items-center gap-2 rounded-lg bg-[#2B8050] px-6 py-3 text-sm font-bold text-white transition-all hover:-translate-y-1 hover:bg-[#37945F]"
          >
            Create an account
            <ArrowRight size={16} />
          </Link>

        </div>
      </div>
    </section>
  );
}

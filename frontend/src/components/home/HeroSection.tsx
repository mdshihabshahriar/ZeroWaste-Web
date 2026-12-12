
import Link from "next/link";
import { ArrowRight, Leaf, HeartHandshake, PackageCheck } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="grid items-center gap-12 pb-16 pt-14 md:grid-cols-2 md:gap-16 md:py-24">

      <div>
        <p className="mb-4 text-[10px] font-bold uppercase tracking-[0.2em] text-[#39845B]">
          Good food. Better together.
        </p>

        <h1 className="max-w-2xl text-4xl font-bold leading-[1.12] tracking-tight text-[#173C2B] sm:text-5xl lg:text-[64px]">
          Surplus food.
          <br />
          Shared purpose.
        </h1>

        <p className="mt-6 max-w-lg text-sm leading-7 text-[#718078] sm:text-base">
          Connect surplus food with the people who need it.
          Donate, collect or receive — every rescue starts with you.
          Together, we can make every meal count.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href="/register"
            className="inline-flex items-center gap-2 rounded-lg bg-[#1F5C3A] px-5 py-3 text-sm font-semibold text-white transition-all hover:-translate-y-1 hover:bg-[#184A2F]"
          >
            Start making a difference
            <ArrowRight size={16} />
          </Link>

          <Link
            href="/how-it-works"
            className="inline-flex items-center gap-2 rounded-lg border border-[#E4EAE3] bg-white px-5 py-3 text-sm font-semibold text-[#233C2E] transition-colors hover:bg-[#EDF4EC]"
          >
            See how it works
            <ArrowRight size={16} />
          </Link>
        </div>

        <p className="mt-6 text-xs text-[#8A958E]">
          One donation. One volunteer. One receiving community.
        </p>
      </div>

      <div className="relative">
        <div className="absolute -inset-4 rounded-4xl bg-[#DCEBDD]/60 blur-2xl" />

        <div className="relative overflow-hidden rounded-3xl bg-[#173F2D] p-6 text-white shadow-2xl sm:p-8">

          <div className="flex items-center justify-between">
            <p className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#B8D4BF]">
              A little extra can go a long way
            </p>
            <Leaf size={20} className="text-[#A7DAB5]" />
          </div>

          <h2 className="mt-8 text-3xl font-bold tracking-tight sm:text-4xl">
            Good food.
            <br />
            A second chance.
          </h2>

          <p className="mt-3 max-w-xs text-xs leading-6 text-[#B8CFC0]">
            Every surplus meal is an opportunity to support someone in need.
          </p>

          <div className="mt-8 space-y-3">
            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.07] p-4">
              <PackageCheck className="text-[#A7DAB5]" size={22} />
              <div>
                <p className="text-sm font-semibold">Food made available</p>
                <p className="mt-1 text-[11px] text-white/50">
                  A donor shares surplus food.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl border border-white/5 bg-white/[0.07] p-4">
              <HeartHandshake className="text-[#A7DAB5]" size={22} />
              <div>
                <p className="text-sm font-semibold">Pickup coordinated</p>
                <p className="mt-1 text-[11px] text-white/50">
                  A volunteer helps coordinate collection.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 rounded-xl bg-[#EAF4E7] p-4 text-[#173F2D]">
              <Leaf className="text-[#39845B]" size={22} />
              <div>
                <p className="text-sm font-bold">Food reaches its destination</p>
                <p className="mt-1 text-[11px] text-[#718078]">
                  The receiver confirms the handoff.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-6 border-t border-white/10 pt-5">
            <p className="text-[10px] text-white/50">
              Small actions. Meaningful impact.
            </p>
          </div>

        </div>
      </div>
    </section>
  );
}

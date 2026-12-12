
import { ShieldCheck, Truck, ClipboardCheck } from "lucide-react";

const features = [
  {
    number: "01",
    title: "Verified donors & receivers",
    description: "Approved community members.",
    icon: ShieldCheck,
  },
  {
    number: "02",
    title: "One clear pickup owner",
    description: "A coordinated collection process.",
    icon: Truck,
  },
  {
    number: "03",
    title: "Confirmation at every handoff",
    description: "Clear donation status updates.",
    icon: ClipboardCheck,
  },
];

export default function TrustHighlights() {
  return (
    <section className="rounded-2xl border border-[#E6EFE3] bg-[#EAF3E6] px-5 py-8 sm:px-8">
      <div className="grid gap-7 md:grid-cols-3 md:gap-5">
        {features.map((feature) => {
          const Icon = feature.icon;

          return (
            <div key={feature.number} className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white text-[#1F5C3A]">
                <Icon size={21} />
              </div>

              <div>
                <p className="text-[10px] font-bold text-[#39845B]">
                  {feature.number}
                </p>

                <h3 className="mt-1 text-sm font-bold text-[#1B3829]">
                  {feature.title}
                </h3>

                <p className="mt-1 text-xs text-[#7A8B80]">
                  {feature.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}

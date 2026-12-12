
import Link from "next/link";
import { ArrowUpRight, Store, Bike, Heart } from "lucide-react";

const roles = [
  {
    title: "Donors",
    subtitle: "Turn your surplus into support.",
    description:
      "For restaurants, event organizers and households with extra food.",
    action: "Join as a donor",
    icon: Store,
    dark: false,
  },
  {
    title: "Volunteers",
    subtitle: "Be the link that makes it happen.",
    description:
      "Find nearby food and help coordinate pickup and delivery.",
    action: "Become a volunteer",
    icon: Bike,
    dark: true,
  },
  {
    title: "Receivers",
    subtitle: "Bring good food to your community.",
    description:
      "For NGOs, shelters, orphanages and families in need.",
    action: "Join as a receiver",
    icon: Heart,
    dark: false,
  },
];

export default function RolesSection() {
  return (
    <section className="py-10">
      <p className="mb-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#39845B]">
        There is a place for you here
      </p>

      <h2 className="mb-8 text-3xl font-bold tracking-tight text-[#173C2B] sm:text-4xl">
        Three roles. One shared mission.
      </h2>

      <div className="grid gap-4 md:grid-cols-3">
        {roles.map((role) => {
          const Icon = role.icon;

          return (
            <Link
              href="/register"
              key={role.title}
              className={`group flex min-h-58.75 flex-col rounded-2xl p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-xl ${
                role.dark
                  ? "bg-[#173F2D] text-white shadow-lg shadow-[#173F2D]/10"
                  : "border border-[#E5EEE2] bg-[#EAF3E6] text-[#1B3829] hover:shadow-[#173C2B]/5"
              }`}
            >
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold">{role.title}</h3>

                <Icon size={25} />
              </div>

              <p className="mt-5 text-sm font-semibold">
                {role.subtitle}
              </p>

              <p className={`mt-2 text-xs leading-6 ${
                role.dark ? "text-white/60" : "text-[#819087]"
              }`}>
                {role.description}
              </p>

              <div className="mt-auto flex items-center gap-2 pt-6 text-xs font-bold">
                {role.action}
                <ArrowUpRight size={16} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>
            </Link>
          );
        })}
      </div>
    </section>
  );
}

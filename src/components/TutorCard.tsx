import { Link } from "react-router-dom";
import { Sparkles, Clock3, GraduationCap, CheckCircle2 } from "lucide-react";
import type { Subject, Tutor } from "@/types";
import { SUBJECTS, DAYS, formatHour } from "@/data/subjects";
import { priceFrom, q } from "@/lib/pricing";
import { Initials } from "./Initials";

export function TutorCard({ tutor, covers }: { tutor: Tutor; covers?: Subject[] }) {
  return (
    <Link
      to={`/tutor/${tutor.slug}`}
      className="group flex w-full flex-col rounded-xl bg-cloud p-5 sm:p-6 transition-all hover:-translate-y-1 hover:bg-surface hover:shadow-xl"
    >
      <div className="flex items-start justify-between">
        <Initials name={tutor.name} className="h-14 w-14 text-lg" />
        <span className="rounded bg-surface px-2.5 py-1 text-xs font-semibold text-ink group-hover:bg-cloud">{tutor.university}</span>
      </div>

      {covers && (
        <p className="mt-4 flex items-center gap-1.5 rounded bg-ink px-2.5 py-1.5 text-xs font-semibold text-surface">
          <CheckCircle2 className="h-3.5 w-3.5 text-brand" />
          Da {covers.map((s) => SUBJECTS.find((x) => x.value === s)?.label).join(" y ")}
        </p>
      )}
      <h3 className="mt-5 text-xl font-semibold">{tutor.name}</h3>
      <p className="text-sm text-muted">{tutor.age} años · De {tutor.from}</p>
      <p className="text-sm text-muted">{tutor.career} · {tutor.year}</p>
      <p className="mt-1.5 flex items-center gap-1.5 text-sm font-medium">
        <GraduationCap className="h-4 w-4 text-brand" /> Promedio {tutor.gpa}<span className="text-muted">/100</span>
      </p>
      <p className="mt-3 text-[15px] leading-snug">{tutor.tagline}</p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {tutor.subjects.map((s) => (
          <span key={s} className="rounded-sm bg-brand-soft px-2.5 py-1 text-xs font-semibold text-brand-dark">
            {SUBJECTS.find((x) => x.value === s)?.label}
          </span>
        ))}
      </div>

      <div className="mt-4 flex gap-2 rounded-lg bg-surface p-3 text-sm group-hover:bg-cloud">
        <Sparkles className="mt-0.5 h-4 w-4 shrink-0 text-brand" />
        <p><span className="font-semibold">Dato curioso:</span> {tutor.funFacts[0]}</p>
      </div>

      <div className="mt-auto flex items-end justify-between pt-5">
        <div className="text-sm text-muted">
          <p className="flex items-center gap-1.5"><Clock3 className="h-4 w-4" /> {formatHour(tutor.hours[0])} – {formatHour(tutor.hours[tutor.hours.length - 1] + 1)}</p>
          <p className="mt-1">{tutor.days.map((d) => DAYS.find((x) => x.value === d)?.short).join(" · ")}</p>
        </div>
        <div className="text-right">
          <p className="text-xs text-muted">desde</p>
          <p className="text-2xl font-semibold">{q(priceFrom(tutor))}</p>
        </div>
      </div>
    </Link>
  );
}

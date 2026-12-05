import type { Day, Subject, TimeOfDay, Tutor } from "@/types";
import { TIMES_OF_DAY } from "@/data/subjects";
import { TUTORS } from "@/data/tutors";

export interface Match { tutor: Tutor; score: number; topicOk: boolean; timeOk: boolean; dayOk: boolean }

/** Ordena a los tutores según qué tan bien encajan con lo que pidió el papá. */
export function matchTutors(subject: Subject, time: TimeOfDay, topicId: string | null, days: Day[] = []): Match[] {
  const wanted = TIMES_OF_DAY.find((t) => t.value === time)!.hours;
  return TUTORS
    .filter((t) => t.subjects.includes(subject))
    .map((tutor) => {
      const topicOk = topicId ? tutor.topics.includes(topicId) : true;
      const overlap = tutor.hours.filter((h) => wanted.includes(h)).length;
      const timeOk  = overlap > 0;
      const dayHits = days.length ? days.filter((d) => tutor.days.includes(d)).length : tutor.days.length;
      const dayOk   = dayHits > 0;
      const score = (topicOk ? 100 : 0) + (dayOk ? 50 : 0) + overlap * 5 + dayHits
        // los especialistas (una sola materia) ganan un poquito
        + (tutor.subjects.length === 1 ? 3 : 0);
      return { tutor, score, topicOk, timeOk, dayOk };
    })
    .sort((a, b) => b.score - a.score);
}

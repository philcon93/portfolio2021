import type { Metadata } from "next";
import { Intro, PageWrapper } from "@/components/page";
import { bio, education, jobs, skills } from "@/content/about";

export const metadata: Metadata = { title: "About" };

export default function About() {
  return (
    <PageWrapper>
      <Intro title="About." />
      {bio.map((paragraph) => (
        <p key={paragraph} className="mb-5 max-w-2xl">
          {paragraph}
        </p>
      ))}

      <h2 className="mt-10 text-4xl">Experience</h2>
      <div className="py-2">{skills.join(" | ")}</div>
      {jobs.map((job) => (
        <Entry key={`${job.title} ${job.timeframe}`} {...job} />
      ))}

      <h2 className="my-3 text-4xl">Education</h2>
      {education.map((entry) => (
        <Entry key={entry.title} {...entry} />
      ))}
    </PageWrapper>
  );
}

type EntryProps = { title: string; subtitle: string; timeframe: string; details?: string[] };

function Entry({ title, subtitle, timeframe, details = [] }: EntryProps) {
  return (
    <div className="py-5">
      <h3 className="mb-3 text-2xl">{title}</h3>
      <div className="mb-2 flex justify-between gap-4 font-bold">
        <span>{subtitle}</span>
        <span className="text-right whitespace-nowrap">{timeframe}</span>
      </div>
      {details.map((detail) => (
        <p key={detail}>{detail}</p>
      ))}
    </div>
  );
}

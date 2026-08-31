import { notFound } from "next/navigation";
import { PLAYLISTS } from "@/content/playlists";
import { aboutTracks } from "@/content/about";
import { projects } from "@/content/projects";
import { experienceEntries } from "@/content/experience";
import { skills } from "@/content/skills";
import { TrackRow } from "@/components/TrackRow";
import { groupSkillsByCategory, sortedProjects, slugify } from "@/lib/content-helpers";

const KNOWN_SLUGS = ["about", "projects", "experience", "skills"] as const;
type KnownSlug = (typeof KNOWN_SLUGS)[number];

function isKnownSlug(slug: string): slug is KnownSlug {
  return (KNOWN_SLUGS as readonly string[]).includes(slug);
}

export function generateStaticParams() {
  return KNOWN_SLUGS.map((slug) => ({ slug }));
}

export const dynamicParams = false;

export default function PlaylistPage({ params }: { params: { slug: string } }) {
  if (!isKnownSlug(params.slug)) {
    notFound();
  }

  const meta = PLAYLISTS.find((p) => p.slug === params.slug)!;

  return (
    <div className="space-y-6">
      <header>
        <p className="text-sm uppercase tracking-wide text-text-muted">Playlist</p>
        <h1 className="text-4xl text-text-primary">{meta.title}</h1>
        <p className="text-text-muted">{meta.description}</p>
      </header>

      <div>
        {params.slug === "about" &&
          aboutTracks.map((track, i) => (
            <TrackRow key={track.slug} id={track.slug} index={i + 1} title={track.title} subtitle="" coverImage="">
              <p className="font-serif text-lg text-text-primary">{track.body}</p>
            </TrackRow>
          ))}

        {params.slug === "projects" &&
          sortedProjects(projects).map((project, i) => (
            <TrackRow
              key={project.slug}
              id={project.slug}
              index={i + 1}
              title={project.title}
              subtitle={project.stack.join(", ")}
              coverImage={project.coverImage}
              meta={project.dateRange}
            >
              <div className="space-y-2">
                <p>
                  <strong>Problem: </strong>
                  {project.writeup.problem}
                </p>
                <p>
                  <strong>Approach: </strong>
                  {project.writeup.approach}
                </p>
                <p>
                  <strong>Result: </strong>
                  {project.writeup.result}
                </p>
              </div>
            </TrackRow>
          ))}

        {params.slug === "experience" &&
          experienceEntries.map((entry, i) => (
            <TrackRow
              key={entry.slug}
              id={entry.slug}
              index={i + 1}
              title={`${entry.role} — ${entry.company}`}
              subtitle={entry.location ?? ""}
              coverImage=""
              meta={entry.dateRange}
            >
              <p>{entry.summary}</p>
              <ul className="mt-2 list-disc pl-5">
                {entry.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            </TrackRow>
          ))}

        {params.slug === "skills" &&
          (() => {
            const grouped = groupSkillsByCategory(skills);
            let runningIndex = 0;
            return Object.entries(grouped).map(([category, items]) => (
              <div key={category} className="mb-6">
                <h2 className="mb-2 text-sm uppercase tracking-wide text-text-muted">{category}</h2>
                {items.map((skill) => {
                  runningIndex += 1;
                  return (
                    <TrackRow
                      key={skill.name}
                      id={slugify(skill.name)}
                      index={runningIndex}
                      title={skill.name}
                      subtitle=""
                      coverImage=""
                    >
                      {skill.proficiency ? (
                        <div className="flex gap-1">
                          {Array.from({ length: 5 }).map((_, idx) => (
                            <span
                              key={idx}
                              className={`h-2 w-2 rounded-full ${idx < skill.proficiency! ? "bg-accent" : "bg-text-muted/30"}`}
                            />
                          ))}
                        </div>
                      ) : null}
                    </TrackRow>
                  );
                })}
              </div>
            ));
          })()}
      </div>
    </div>
  );
}

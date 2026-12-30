import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Chapter } from "@/components/chapter";
import { GalleryButton, GalleryProvider } from "@/components/gallery";
import { projects } from "@/content/projects";

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = projects.find((item) => item.slug === slug);
  if (!project) return {};
  return {
    title: `${project.name}, ${project.summary}`,
    description: project.chapters[0].text,
  };
}

export default async function ProjectPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const index = projects.findIndex((item) => item.slug === slug);
  if (index === -1) notFound();

  const project = projects[index];
  const next = projects[(index + 1) % projects.length];

  return (
    <GalleryProvider slug={project.slug}>
      <article>
        <header
          className={`grid text-white lg:min-h-[calc(100svh-4.5rem)] lg:grid-cols-[minmax(26rem,1fr)_1.9fr] ${project.colour}`}
        >
          <div className="flex flex-col justify-between gap-12 px-5 py-12 sm:px-8 lg:py-14 lg:pl-[max(2rem,calc((100vw-80rem)/2+2rem))]">
            <h1 className="text-6xl leading-none lg:text-7xl">{project.name}</h1>
            <dl>
              {project.facts.map((fact) => (
                <div key={fact.label} className="border-t border-white/50 py-4">
                  <dt className="text-sm text-white/90">{fact.label}</dt>
                  <dd className="text-lg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className="relative min-h-[22rem] sm:min-h-[32rem]">
            <Image
              src={project.cover.src}
              alt={project.cover.alt}
              fill
              preload
              fetchPriority="high"
              sizes="(min-width: 1024px) 66vw, 125vw"
              placeholder="blur"
              className="object-cover"
            />
            <GalleryButton photo={project.cover.src} />
          </div>
        </header>

        {project.chapters.map((chapter) => (
          <Chapter key={chapter.title} chapter={chapter} />
        ))}

        <nav aria-label="Next project" className="mt-20 lg:mt-28">
          <Link
            href={`/projects/${next.slug}`}
            prefetch
            className={`on-dark group block text-white ${next.colour}`}
          >
            <span className="mx-auto flex max-w-7xl items-end justify-between gap-6 px-5 pt-12 sm:px-8 lg:pt-16">
              <span className="flex flex-col gap-8 self-center pb-12 sm:flex-row sm:items-center sm:gap-12 lg:pb-16">
                <span>
                  <span className="block text-lg">Next</span>
                  <span className="mt-1 block font-display text-5xl leading-none font-bold tracking-[-0.02em] sm:text-7xl lg:text-8xl">
                    {next.name}
                  </span>
                  <span className="mt-3 block text-lg text-white/90">
                    {next.summary}
                  </span>
                </span>
                <span className="grid size-14 shrink-0 place-items-center rounded-full border border-white/50 transition-colors duration-300 group-hover:bg-white group-hover:text-ink lg:size-16">
                  <svg
                    viewBox="0 0 24 24"
                    aria-hidden
                    className="size-6 fill-none stroke-current stroke-2"
                  >
                    <path
                      d="M4 12h15M13 6l6 6-6 6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </span>
              </span>
              <Image
                src={next.door.src}
                alt=""
                sizes="(min-width: 1024px) 288px, 40vw"
                placeholder="blur"
                className="arch aspect-[3/4] w-[36%] max-w-72 origin-bottom object-cover transition-transform duration-500 ease-out group-hover:scale-105"
              />
            </span>
          </Link>
        </nav>
      </article>
    </GalleryProvider>
  );
}

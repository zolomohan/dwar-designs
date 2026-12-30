import Image from "next/image";
import { GalleryButton } from "@/components/gallery";
import { SectionHeading } from "@/components/section-heading";
import type { Chapter as ChapterContent } from "@/content/projects";

type Props = { slug: string; chapter: ChapterContent };

export function Chapter({ slug, chapter }: Props) {
  return (
    <section className="mx-auto max-w-7xl px-5 pt-20 sm:px-8 lg:pt-28">
      <SectionHeading title={chapter.title} text={chapter.text} />
      <div className="mt-10">
        <Pictures slug={slug} chapter={chapter} />
      </div>
    </section>
  );
}

function Pictures({ slug, chapter: { layout, pictures } }: Props) {
  if (layout === "feature") {
    return (
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-[1.9fr_1fr] lg:grid-rows-2">
        {pictures.map((picture, index) => (
          <div
            key={picture.src.src}
            className={`relative ${index === 0 ? "col-span-2 lg:col-span-1 lg:row-span-2" : ""}`}
          >
            <Image
              src={picture.src}
              alt={picture.alt}
              sizes={
                index === 0
                  ? "(min-width: 1280px) 800px, (min-width: 1024px) 65vw, 100vw"
                  : "(min-width: 1280px) 420px, (min-width: 1024px) 34vw, 50vw"
              }
              placeholder="blur"
              className="h-full w-full object-cover"
            />
            <GalleryButton slug={slug} photo={picture.src} />
          </div>
        ))}
      </div>
    );
  }

  if (layout === "angles") {
    return (
      <div className="grid gap-3 sm:grid-cols-2 sm:gap-4">
        {pictures.map((picture) => (
          <div key={picture.src.src} className="relative">
            <Image
              src={picture.src}
              alt={picture.alt}
              sizes="(min-width: 1280px) 600px, (min-width: 640px) 50vw, 100vw"
              placeholder="blur"
              className="w-full"
            />
            <GalleryButton slug={slug} photo={picture.src} />
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="grid gap-10 md:grid-cols-3 md:gap-4">
      {pictures.map((picture) => (
        <figure key={picture.src.src}>
          <div className="relative">
            <Image
              src={picture.src}
              alt={picture.alt}
              sizes="(min-width: 1280px) 400px, (min-width: 768px) 33vw, 100vw"
              placeholder="blur"
              className="w-full"
            />
            <GalleryButton slug={slug} photo={picture.src} />
          </div>
          <figcaption className="mt-4">
            <span className="block font-display text-xl font-bold text-title">
              {picture.title}
            </span>
            {picture.caption}
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

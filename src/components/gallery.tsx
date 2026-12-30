"use client";

import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import {
  createContext,
  use,
  useEffect,
  useLayoutEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { galleryOf, projects, type Project } from "@/content/projects";

type Open = (slug: string, photo: StaticImageData) => void;
type View = { project: Project; index: number; onItsPage: boolean };

const GalleryContext = createContext<Open>(() => {});

/** Holds the one full-screen gallery that every photo on the site opens. */
export function GalleryProvider({ children }: { children: ReactNode }) {
  const [view, setView] = useState<View | null>(null);

  const open: Open = (slug, photo) => {
    const project = projects.find((item) => item.slug === slug);
    if (!project) return;
    const index = galleryOf(project).findIndex(
      ({ src, crops }) => src.src === photo.src || crops.includes(photo.src),
    );
    setView({
      project,
      index: Math.max(index, 0),
      onItsPage: window.location.pathname === `/projects/${slug}`,
    });
  };

  return (
    <GalleryContext value={open}>
      {children}
      {view && <Gallery {...view} onClose={() => setView(null)} />}
    </GalleryContext>
  );
}

/**
 * Covers a photo and opens the project's gallery at that photo. The photo's
 * wrapper must be `relative`.
 */
export function GalleryButton({
  slug,
  photo,
  className = "",
}: {
  slug: string;
  photo: StaticImageData;
  className?: string;
}) {
  const open = use(GalleryContext);
  const project = projects.find((item) => item.slug === slug);

  return (
    <button
      type="button"
      aria-haspopup="dialog"
      aria-label={`Open the ${project?.name} gallery`}
      onClick={() => open(slug, photo)}
      className={`photo-button absolute inset-0 ${className}`}
    />
  );
}

const roundButton =
  "grid size-11 shrink-0 place-items-center rounded-full border border-white/30 transition-colors hover:bg-white hover:text-ink";

function Icon({ d }: { d: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden
      className="size-5 fill-none stroke-current stroke-2"
    >
      <path d={d} strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

function Gallery({
  project,
  index: first,
  onItsPage,
  onClose,
}: View & { onClose: () => void }) {
  const pictures = galleryOf(project);
  const count = pictures.length;
  const [index, setIndex] = useState(first);
  const dialog = useRef<HTMLDialogElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);
  const thumbs = useRef<HTMLUListElement>(null);
  const touch = useRef<{ x: number; y: number } | null>(null);

  const picture = pictures[index];
  const near = [index, (index + 1) % count, (index + count - 1) % count];
  const step = (by: number) => setIndex((now) => (now + by + count) % count);

  // A layout effect, so that closing runs while the dialog is still in the
  // page and the browser can hand focus back to the photo.
  useLayoutEffect(() => {
    const element = dialog.current!;
    element.showModal();
    closeButton.current!.focus();
    return () => element.close();
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      const by = { ArrowLeft: -1, ArrowRight: 1 }[event.key];
      if (!by) return;
      event.preventDefault();
      setIndex((now) => (now + by + count) % count);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [count]);

  // Keep the current thumbnail in the middle of the strip.
  useEffect(() => {
    const strip = thumbs.current!;
    const thumb = strip.children[index] as HTMLElement;
    strip.scrollTo({
      left: thumb.offsetLeft - (strip.clientWidth - thumb.clientWidth) / 2,
    });
  }, [index]);

  return (
    <dialog
      ref={dialog}
      aria-label={`${project.name} gallery`}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="gallery on-dark fixed inset-0 h-dvh max-h-none w-full max-w-none flex-col bg-ink text-white open:flex"
    >
      <div className="flex items-center justify-between gap-4 px-5 py-4 sm:px-8">
        <p className="flex min-w-0 flex-wrap items-baseline gap-x-5">
          <span className="font-display text-2xl font-bold">
            {project.name}
          </span>
          {!onItsPage && (
            <Link
              href={`/projects/${project.slug}`}
              onClick={onClose}
              className="py-1 underline decoration-white/50 underline-offset-4 hover:decoration-white"
            >
              See the project
            </Link>
          )}
        </p>
        <div className="flex items-center gap-5">
          <p aria-live="polite" className="tabular-nums">
            <span className="sr-only">Photo </span>
            {index + 1}
            <span aria-hidden> / </span>
            <span className="sr-only"> of </span>
            {count}
          </p>
          <button
            type="button"
            ref={closeButton}
            aria-label="Close gallery"
            onClick={onClose}
            className={roundButton}
          >
            <Icon d="M6 6l12 12M18 6L6 18" />
          </button>
        </div>
      </div>

      <div className="flex min-h-0 flex-1 items-center gap-6 sm:px-8">
        <button
          type="button"
          aria-label="Previous photo"
          onClick={() => step(-1)}
          className={`${roundButton} max-sm:hidden`}
        >
          <Icon d="M14.5 5.5L8 12l6.5 6.5" />
        </button>
        <div
          className="relative h-full flex-1"
          onTouchStart={({ touches }) => {
            touch.current =
              touches.length === 1
                ? { x: touches[0].clientX, y: touches[0].clientY }
                : null;
          }}
          onTouchEnd={({ changedTouches }) => {
            if (!touch.current) return;
            const x = changedTouches[0].clientX - touch.current.x;
            const y = changedTouches[0].clientY - touch.current.y;
            touch.current = null;
            if (Math.abs(x) > 40 && Math.abs(x) > Math.abs(y)) {
              step(x < 0 ? 1 : -1);
            }
          }}
        >
          {/* The photos either side are loaded ahead, ready to fade in. */}
          {pictures.map(
            (item, position) =>
              near.includes(position) && (
                <Image
                  key={item.src.src}
                  src={item.src}
                  alt={position === index ? item.alt : ""}
                  fill
                  loading="eager"
                  sizes="100vw"
                  placeholder="blur"
                  className={`object-contain transition-opacity duration-300 ${position === index ? "" : "opacity-0"}`}
                />
              ),
          )}
        </div>
        <button
          type="button"
          aria-label="Next photo"
          onClick={() => step(1)}
          className={`${roundButton} max-sm:hidden`}
        >
          <Icon d="M9.5 5.5L16 12l-6.5 6.5" />
        </button>
      </div>

      <p className="min-h-6 px-5 pt-4 text-center">{picture.title}</p>
      <ul
        ref={thumbs}
        className="relative flex gap-2 overflow-x-auto px-5 pt-3 pb-5 sm:px-8"
      >
        {pictures.map((item, position) => (
          <li
            key={item.src.src}
            className="shrink-0 first:ml-auto last:mr-auto"
          >
            <button
              type="button"
              aria-label={`Photo ${position + 1}: ${item.alt}`}
              aria-current={position === index}
              onClick={() => setIndex(position)}
              className="photo-button relative block opacity-45 transition-opacity hover:opacity-80 aria-[current=true]:opacity-100"
            >
              <Image
                src={item.src}
                alt=""
                sizes="96px"
                className="h-12 w-16 object-cover sm:h-14 sm:w-20"
              />
            </button>
          </li>
        ))}
      </ul>
    </dialog>
  );
}

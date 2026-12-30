import Image from "next/image";
import logo from "@/assets/logo.png";
import board from "@/assets/material-board.jpg";
import drawing from "@/assets/p1-drawing.png";
import exterior from "@/assets/p1-exterior-night.jpg";
import bedroom from "@/assets/p1-master.jpg";
import daylight from "@/assets/p1-render-day.jpg";
import living from "@/assets/p4-living.jpg";
import { GalleryButton } from "@/components/gallery";

const sizes = "(min-width: 1024px) 280px, 45vw";

/* Each picture fills a 4:3 stage. They are decorative: the captions say it all. */

const renders = [
  { src: bedroom, slug: "project-1", place: "top-0 right-0" },
  { src: exterior, slug: "project-1", place: "top-[12%] left-[12%]" },
  { src: living, slug: "project-4", place: "bottom-0 left-0" },
];

function Renders() {
  return renders.map(({ src, slug, place }) => (
    <div key={place} className={`absolute h-[76%] w-[76%] ${place}`}>
      <Image
        src={src}
        alt=""
        sizes={sizes}
        className="h-full w-full border-4 border-white object-cover"
      />
      <GalleryButton slug={slug} photo={src} />
    </div>
  ));
}

function Drawings() {
  return (
    <div className="absolute inset-0 bg-white p-[4%]">
      <div className="flex h-full border border-ink">
        <div className="relative flex-1">
          <Image
            src={drawing}
            alt=""
            fill
            sizes={sizes}
            className="object-cover object-[50%_35%]"
          />
        </div>
        {/* The title strip down the side of a drawing sheet */}
        <div className="flex w-[17%] flex-col justify-end border-l border-ink">
          <span className="h-[14%] border-t border-ink" />
          <span className="h-[14%] border-t border-ink" />
          <span className="flex items-center justify-center border-t border-ink px-[12%] py-[24%]">
            <Image src={logo} alt="" sizes="60px" className="w-full" />
          </span>
        </div>
      </div>
    </div>
  );
}

function Materials() {
  return (
    <Image
      src={board}
      alt=""
      sizes={sizes}
      className="absolute inset-0 h-full w-full object-cover"
    />
  );
}

function Files() {
  return (
    <>
      <div className="absolute inset-x-0 top-[10%] bottom-0 rounded-lg bg-silver" />
      <div className="absolute top-0 left-0 h-[20%] w-[38%] rounded-t-lg bg-silver" />
      <Image
        src={daylight}
        alt=""
        sizes={sizes}
        className="absolute top-[16%] left-[6%] h-[50%] w-[88%] object-cover object-[50%_35%]"
      />
      <div className="absolute inset-x-0 top-[36%] bottom-0 flex items-center justify-center rounded-lg bg-white">
        <Image src={logo} alt="" sizes="120px" className="w-[42%]" />
      </div>
    </>
  );
}

const items = [
  { title: "Renders", text: "Inside and out", Picture: Renders },
  { title: "Drawings", text: "Ready to build from", Picture: Drawings },
  { title: "Materials list", text: "Ready to shop from", Picture: Materials },
  { title: "Digital files", text: "Yours to keep", Picture: Files },
];

export function Deliverables() {
  return (
    <ul className="grid grid-cols-2 gap-x-5 gap-y-12 lg:grid-cols-4 lg:gap-x-10">
      {items.map(({ title, text, Picture }) => (
        <li key={title}>
          <div className="relative aspect-[4/3]">
            <Picture />
          </div>
          <h3 className="mt-6 text-xl leading-tight sm:text-2xl">{title}</h3>
          <p className="mt-1 text-white/90">{text}</p>
        </li>
      ))}
    </ul>
  );
}

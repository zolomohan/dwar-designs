import Image from "next/image";
import { GalleryButton } from "@/components/gallery";
import p2Exterior from "@/assets/p2-exterior-night.jpg";
import villa from "@/assets/doorway-view.jpg";

/**
 * The logo's arch as a working door: a flat red leaf in a burgundy frame that
 * shows only along the top and right, opening onto one of the homes.
 * Motion and depth live in globals.css under "The hero doorway".
 */
export function Doorway() {
  return (
    <div className="doorway arch relative aspect-[559/788] w-full bg-edge">
      <div className="doorway-opening arch absolute top-[5.2%] right-[6.4%] bottom-0 left-0 overflow-hidden bg-ink">
        <Image
          src={villa}
          alt="Villa at dusk with a large arched balcony, seen through an open red door"
          fill
          preload
          fetchPriority="high"
          sizes="(min-width: 1024px) 680px, 540px"
          className="doorway-view object-cover object-[35%_100%]"
        />
        <div aria-hidden className="door arch absolute inset-0 bg-ruby">
          <div className="door-handle text-white" />
        </div>
      </div>
      <GalleryButton slug="project-2" photo={p2Exterior} className="arch" />
    </div>
  );
}

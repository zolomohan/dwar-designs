import type { StaticImageData } from "next/image";
import door1 from "@/assets/door-1.jpg";
import door2 from "@/assets/door-2.jpg";
import door3 from "@/assets/door-3.jpg";
import door4 from "@/assets/door-4.jpg";
import fullP1Balcony from "@/assets/full/p1-balcony.jpg";
import fullP1Dining from "@/assets/full/p1-dining.jpg";
import fullP1ExteriorNight from "@/assets/full/p1-exterior-night.jpg";
import fullP1Kids from "@/assets/full/p1-kids.jpg";
import fullP1Kitchen from "@/assets/full/p1-kitchen.jpg";
import fullP1KitchenSink from "@/assets/full/p1-kitchen-sink.jpg";
import fullP1Living from "@/assets/full/p1-living.jpg";
import fullP1LivingPooja from "@/assets/full/p1-living-pooja.jpg";
import fullP1Master from "@/assets/full/p1-master.jpg";
import fullP1RenderDay from "@/assets/full/p1-render-day.jpg";
import fullP1SitOut from "@/assets/full/p1-sit-out.jpg";
import fullP2Bedroom from "@/assets/full/p2-bedroom.jpg";
import fullP2ExteriorDay from "@/assets/full/p2-exterior-day.jpg";
import fullP2ExteriorNight from "@/assets/full/p2-exterior-night.jpg";
import fullP2Living from "@/assets/full/p2-living.jpg";
import fullP2Sofa from "@/assets/full/p2-sofa.jpg";
import fullP2Staircase from "@/assets/full/p2-staircase.jpg";
import fullP3Dining from "@/assets/full/p3-dining.jpg";
import fullP3Doorway from "@/assets/full/p3-doorway.jpg";
import fullP3KitchenHob from "@/assets/full/p3-kitchen-hob.jpg";
import fullP3KitchenShelves from "@/assets/full/p3-kitchen-shelves.jpg";
import fullP3KitchenWindow from "@/assets/full/p3-kitchen-window.jpg";
import fullP3Living from "@/assets/full/p3-living.jpg";
import fullP3Master from "@/assets/full/p3-master.jpg";
import fullP3Swing from "@/assets/full/p3-swing.jpg";
import fullP3Tv from "@/assets/full/p3-tv.jpg";
import fullP4ArtWall from "@/assets/full/p4-art-wall.jpg";
import fullP4Kitchen from "@/assets/full/p4-kitchen.jpg";
import fullP4KitchenSink from "@/assets/full/p4-kitchen-sink.jpg";
import fullP4Living from "@/assets/full/p4-living.jpg";
import fullP4Pooja from "@/assets/full/p4-pooja.jpg";
import p1Balcony from "@/assets/p1-balcony.jpg";
import p1Corner1 from "@/assets/p1-corner-1.jpg";
import p1Corner2 from "@/assets/p1-corner-2.jpg";
import p1Corner3 from "@/assets/p1-corner-3.jpg";
import p1Corner4 from "@/assets/p1-corner-4.jpg";
import p1Drawing from "@/assets/p1-drawing.png";
import p1Exterior from "@/assets/p1-exterior-night.jpg";
import p1Kids from "@/assets/p1-kids.jpg";
import p1Kitchen from "@/assets/p1-kitchen.jpg";
import p1LivingPooja from "@/assets/p1-living-pooja.jpg";
import p1Living from "@/assets/p1-living.jpg";
import p1Master from "@/assets/p1-master.jpg";
import p1Render from "@/assets/p1-render-day.jpg";
import p2Bedroom from "@/assets/p2-bedroom.jpg";
import p2Exterior from "@/assets/p2-exterior-night.jpg";
import p2Living from "@/assets/p2-living.jpg";
import p2Sofa from "@/assets/p2-sofa.jpg";
import p2Staircase from "@/assets/staircase-dining.jpg";
import p2Day from "@/assets/start-plot.jpg";
import p3Dining from "@/assets/p3-dining.jpg";
import p3Doorway from "@/assets/p3-doorway.jpg";
import p3Kitchen from "@/assets/p3-kitchen.jpg";
import p3Living from "@/assets/p3-living.jpg";
import p3Master from "@/assets/p3-master.jpg";
import p3Music from "@/assets/p3-music.jpg";
import p3Swing from "@/assets/p3-swing.jpg";
import p3SwingView from "@/assets/p3-swing-view.jpg";
import p3Tv from "@/assets/p3-tv.jpg";
import p4ArtWall from "@/assets/p4-art-wall.jpg";
import p4Kitchen from "@/assets/p4-kitchen.jpg";
import p4Living from "@/assets/p4-living.jpg";
import p4Lounge from "@/assets/p4-lounge.jpg";
import p4Master from "@/assets/p4-master.jpg";
import p4Pooja from "@/assets/p4-pooja.jpg";
import p4Tv from "@/assets/p4-tv.jpg";

export type Picture = {
  src: StaticImageData;
  /** The whole photo, for the gallery, where `src` is a crop of it. */
  full?: StaticImageData;
  alt: string;
  title?: string;
  caption?: string;
};

/**
 * `feature`: one large picture beside two stacked ones.
 * `rooms`: three captioned portraits.
 * `angles`: four views of one space.
 */
export type Chapter = {
  layout: "feature" | "rooms" | "angles";
  title: string;
  text: string;
  pictures: Picture[];
};

export type Project = {
  slug: string;
  name: string;
  summary: string;
  colour: string;
  door: Picture;
  cover: Picture;
  facts: { label: string; value: string }[];
  chapters: Chapter[];
  /** Shown in the gallery only, after the pictures on the page. */
  more?: Picture[];
};

/**
 * Every picture of a project, whole, in the order the gallery shows them. Two
 * crops of one photo appear once. `crops` lists what the pages show of each.
 */
export function galleryOf({ cover, chapters, more = [] }: Project) {
  const gallery: (Picture & { crops: string[] })[] = [];
  for (const picture of [
    cover,
    ...chapters.flatMap(({ pictures }) => pictures),
    ...more,
  ]) {
    const src = picture.full ?? picture.src;
    const seen = gallery.find((item) => item.src.src === src.src);
    if (seen) seen.crops.push(picture.src.src);
    else gallery.push({ ...picture, src, crops: [picture.src.src] });
  }
  return gallery;
}

export const projects: Project[] = [
  {
    slug: "project-1",
    name: "Project 1",
    summary: "4 BHK villa, Bengaluru",
    colour: "bg-ink",
    door: {
      src: door1,
      alt: "Living room with a wood-panelled wall and a green armchair",
    },
    cover: {
      src: p1Exterior,
      full: fullP1ExteriorNight,
      alt: "Concrete villa at night with warm light in its framed balcony and slatted ground floor",
    },
    facts: [
      { label: "Location", value: "KHB Suryanagar, Bengaluru" },
      { label: "Size", value: "4 BHK villa" },
      { label: "What we designed", value: "Architecture and interiors" },
    ],
    chapters: [
      {
        layout: "feature",
        title: "Living, dining and kitchen, all connected",
        text: "Whoever is cooking, eating or watching TV, everyone is still together.",
        pictures: [
          {
            src: p1Living,
            full: fullP1Living,
            alt: "Living room with a long grey sofa, lit wooden shelves and a green armchair",
          },
          {
            src: p1LivingPooja,
            full: fullP1LivingPooja,
            alt: "View past the sofa to a carved wooden pooja and the kitchen beyond",
          },
          {
            src: p1Kitchen,
            full: fullP1Kitchen,
            alt: "Kitchen with dark wooden cabinets and glossy green tiles",
          },
        ],
      },
      {
        layout: "rooms",
        title: "A different feeling in each room",
        text: "One strong colour or material at a time keeps the house interesting and easy on the eye.",
        pictures: [
          {
            src: p1Kids,
            full: fullP1Kids,
            alt: "Pale grey bedroom with a blue pegboard above the study desk",
            title: "Kid’s bedroom",
            caption: "Quiet tones, playful corners",
          },
          {
            src: p1Master,
            full: fullP1Master,
            alt: "Bedroom with terracotta tiles either side of the bed and a green bedspread",
            title: "Master bedroom",
            caption: "Warm clay tiles and a window seat",
          },
          {
            src: p1Balcony,
            full: fullP1Balcony,
            alt: "Balcony with cane chairs, patterned floor tiles and a brick screen",
            title: "Balcony",
            caption: "A jaali screen for shade and privacy",
          },
        ],
      },
      {
        layout: "angles",
        title: "Every corner, considered",
        text: "One living room, designed to look right from wherever you stand.",
        pictures: [
          { src: p1Corner1, full: fullP1Living, alt: "Living room facing the lit shelves" },
          { src: p1Corner2, alt: "Living room facing the television wall" },
          { src: p1Corner3, alt: "Living room facing the pooja and kitchen" },
          { src: p1Corner4, alt: "Living room facing the staircase and dining" },
        ],
      },
    ],
    more: [
      {
        src: fullP1Dining,
        alt: "Dining table beneath a staircase with glass globe lights and a white brick wall",
      },
      {
        src: fullP1KitchenSink,
        alt: "View from the kitchen past green tiles to the living room",
      },
      {
        src: fullP1SitOut,
        alt: "Balcony with two chairs, patterned floor tiles and a slatted wooden wall",
      },
      {
        src: p1Render,
        full: fullP1RenderDay,
        alt: "Daylight render of the same concrete villa with a framed balcony",
      },
      {
        src: p1Drawing,
        alt: "Front elevation drawing of the villa with dimensions and level marks",
      },
    ],
  },
  {
    slug: "project-2",
    name: "Project 2",
    summary: "4 BHK villa, Bengaluru",
    colour: "bg-burgundy",
    door: {
      src: door2,
      alt: "Hallway with a cane screen, marble floor and curved staircase",
    },
    cover: {
      src: p2Exterior,
      full: fullP2ExteriorNight,
      alt: "Villa at dusk with a large arched balcony and a brick lattice parapet",
    },
    facts: [
      { label: "Location", value: "JR Urbania Prime, Bengaluru" },
      { label: "Size", value: "4 BHK villa" },
      { label: "What we designed", value: "Architecture and interiors" },
    ],
    chapters: [
      {
        layout: "feature",
        title: "One lovely idea, repeated through the house",
        text: "The arch at the front returns in the walls, the doors and the kitchen, so it all feels like one home.",
        pictures: [
          {
            src: p2Living,
            full: fullP2Living,
            alt: "Open living space with a cane screen, marble table and staircase behind",
          },
          {
            src: p2Sofa,
            full: fullP2Sofa,
            alt: "Tan sofa beneath three arched wall mouldings",
          },
          {
            src: p2Bedroom,
            full: fullP2Bedroom,
            alt: "Bedroom with a leaf mural and a green bedspread",
          },
        ],
      },
    ],
    more: [
      {
        src: p2Staircase,
        full: fullP2Staircase,
        alt: "Dining table with green chairs beneath a curved staircase and a painted leaf mural",
      },
      {
        src: p2Day,
        full: fullP2ExteriorDay,
        alt: "White villa with an arched balcony and brick lattice parapet",
      },
    ],
  },
  {
    slug: "project-3",
    name: "Project 3",
    summary: "3 BHK apartment, Chennai",
    colour: "bg-sage",
    door: {
      src: door3,
      alt: "Wooden swing hung on brass chains in front of a green sofa",
    },
    cover: {
      src: p3Swing,
      full: fullP3Swing,
      alt: "Living room with a wooden swing, green leather sofa and a painted folding screen",
    },
    facts: [
      { label: "Location", value: "Brigade Xanadu, Chennai" },
      { label: "Size", value: "3 BHK apartment" },
      { label: "What we designed", value: "Interiors" },
    ],
    chapters: [
      {
        layout: "feature",
        title: "Calm colours, with room for the things you love",
        text: "Pale walls and floors let the brass, cane and Indian art stand out.",
        pictures: [
          {
            src: p3Living,
            full: fullP3Living,
            alt: "Pale living and dining room with fluted glass doors and Indian art",
          },
          {
            src: p3Dining,
            full: fullP3Dining,
            alt: "Dining table beside an arched wooden doorway",
          },
          {
            src: p3Tv,
            full: fullP3Tv,
            alt: "View along the living room to the swing and dining table",
          },
        ],
      },
      {
        layout: "rooms",
        title: "A place for everything",
        text: "Plenty of storage keeps the rooms looking this calm on an ordinary day.",
        pictures: [
          {
            src: p3Kitchen,
            alt: "Kitchen with lit glass-fronted shelves and wooden cabinets",
            title: "Kitchen",
            caption: "Lit glass shelves above wooden cabinets",
          },
          {
            src: p3Master,
            full: fullP3Master,
            alt: "Bedroom with a dark bed frame, wooden floor and framed prints",
            title: "Master bedroom",
            caption: "Wooden floor and a mirrored wardrobe",
          },
          {
            src: p3Music,
            alt: "Room with a black piano, green curtains and tall green cupboards",
            title: "Music and study",
            caption: "A piano, a desk and tall cupboards",
          },
        ],
      },
    ],
    more: [
      {
        src: fullP3KitchenShelves,
        alt: "Kitchen counter with lit shelves, tall cupboards and wooden drawers",
      },
      {
        src: fullP3KitchenHob,
        alt: "Kitchen with a black counter, wooden cabinets and fluted glass",
      },
      {
        src: fullP3KitchenWindow,
        alt: "Kitchen sink beneath a bright window, seen past a fluted glass door",
      },
      {
        src: p3SwingView,
        full: fullP3Tv,
        alt: "Living room with a wooden swing, green sofa and arched doorways",
      },
      {
        src: p3Doorway,
        full: fullP3Doorway,
        alt: "Arched wooden doorway opening onto a pale living room with a swing",
      },
    ],
  },
  {
    slug: "project-4",
    name: "Project 4",
    summary: "Home interiors",
    colour: "bg-marigold",
    door: {
      src: door4,
      alt: "Gallery wall of framed pictures above sage green panelling",
    },
    cover: {
      src: p4Living,
      full: fullP4Living,
      alt: "Living room with a cane-sided sofa, marigold wingback chair and gallery wall",
    },
    facts: [
      { label: "Project", value: "Home interiors" },
      { label: "Rooms", value: "Living, dining, pooja, kitchen and bedroom" },
      {
        label: "What we designed",
        value: "Mood board, renders, interiors and site visits",
      },
    ],
    chapters: [
      {
        layout: "feature",
        title: "A wall for your favourite things",
        text: "Framed art and collected objects take centre stage, with soft green all around.",
        pictures: [
          {
            src: p4ArtWall,
            full: fullP4ArtWall,
            alt: "Framed art and ornaments on a forest mural above a fluted wooden counter",
          },
          {
            src: p4Tv,
            alt: "Television wall with a green cabinet and an arched display niche",
          },
          {
            src: p4Lounge,
            alt: "Living and dining room with a patterned marigold armchair",
          },
        ],
      },
      {
        layout: "rooms",
        title: "One set of colours, used room by room",
        text: "Sage green leads in the kitchen and marigold in the bedroom, so the home feels connected.",
        pictures: [
          {
            src: p4Pooja,
            full: fullP4Pooja,
            alt: "Wooden pooja cupboard with glowing arched glass doors",
            title: "Pooja",
            caption: "Arched doors that glow from within",
          },
          {
            src: p4Kitchen,
            full: fullP4Kitchen,
            alt: "Kitchen with sage green cabinets and a zigzag tiled wall",
            title: "Kitchen",
            caption: "Sage cabinets and zigzag tiles",
          },
          {
            src: p4Master,
            alt: "Bedroom with a tall marigold headboard and a painted branch mural",
            title: "Master bedroom",
            caption: "A soft marigold headboard",
          },
        ],
      },
    ],
    more: [
      {
        src: fullP4KitchenSink,
        alt: "Kitchen corner with sage green cupboards, pale wood and a zigzag tiled wall",
      },
    ],
  },
];

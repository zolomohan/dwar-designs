import Image, { type StaticImageData } from "next/image";
import sadhana from "@/assets/sadhana.jpg";
import suhruth from "@/assets/suhruth.jpg";

type Person = {
  name: string;
  linkedin: string;
  photo: StaticImageData;
};

const people: Person[] = [
  {
    name: "Suhruth Chaitanya",
    linkedin: "https://www.linkedin.com/in/suhruth-chaitanya-24b75318b/",
    photo: suhruth,
  },
  {
    name: "Sadhana Upendran",
    linkedin: "https://www.linkedin.com/in/sadhana-upendran-7022a0103/",
    photo: sadhana,
  },
];

export function People() {
  return (
    <ul className="grid grid-cols-2 gap-5 sm:gap-8">
      {people.map((person) => (
        <li key={person.name}>
          <a
            href={person.linkedin}
            target="_blank"
            rel="noopener"
            className="group block text-center"
          >
            <span className="arch block overflow-hidden">
              <Image
                src={person.photo}
                alt=""
                sizes="(min-width: 1024px) 240px, 45vw"
                placeholder="blur"
                className="aspect-[4/5] w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] motion-reduce:transform-none"
              />
            </span>
            <h3 className="mt-6 text-xl leading-tight text-title decoration-2 underline-offset-8 group-hover:underline sm:text-2xl">
              {person.name}
              {/* The no-break space keeps the mark on the same line as the surname. */}
              {"\u00a0"}
              <svg
                viewBox="0 0 24 24"
                aria-hidden
                className="ml-0.5 inline size-[0.8em] -translate-y-[0.08em] fill-current"
              >
                <path
                  fillRule="evenodd"
                  d="M4 1h16a3 3 0 0 1 3 3v16a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V4a3 3 0 0 1 3-3zM5 9.5v9.5h3V9.5zM6.5 5a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4zM10 9.5V19h3v-5c0-1.3.6-2.1 1.7-2.1s1.5.8 1.5 2.1v5h3v-5.7c0-2.6-1.4-4-3.4-4-1.3 0-2.2.6-2.8 1.5V9.5z"
                />
              </svg>
              <span className="sr-only"> on LinkedIn, opens in a new tab</span>
            </h3>
            <p className="mt-1.5">Principal Architect</p>
          </a>
        </li>
      ))}
    </ul>
  );
}

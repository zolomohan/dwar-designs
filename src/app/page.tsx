import Image from "next/image";
import Link from "next/link";
import drawing from "@/assets/p1-drawing.png";
import render from "@/assets/p1-render-day.jpg";
import staircase from "@/assets/staircase-dining.jpg";
import p1Living from "@/assets/p1-living.jpg";
import p4Living from "@/assets/p4-living.jpg";
import startAdd from "@/assets/start-add.jpg";
import startFinish from "@/assets/start-finish.jpg";
import startPlot from "@/assets/start-plot.jpg";
import { columns, container, doorWidth } from "@/components/columns";
import { Deliverables } from "@/components/deliverables";
import { Doorway } from "@/components/doorway";
import { GalleryButton } from "@/components/gallery";
import { Hero } from "@/components/hero";
import { People } from "@/components/people";
import { SectionHeading } from "@/components/section-heading";
import { StairHeading } from "@/components/stair-heading";
import { Steps } from "@/components/steps";
import { projects } from "@/content/projects";
import { promises, questions } from "@/content/studio";

const starts = [
  {
    title: "I have a plot",
    text: "We design the whole house, from the layout to the last cupboard.",
    src: startPlot,
    slug: "project-2",
    full: startPlot,
    alt: "White villa with an arched balcony and brick lattice parapet",
  },
  {
    title: "I want to add to my home",
    text: "We plan new rooms, floors or terraces that sit well with what you have.",
    src: startAdd,
    slug: "project-1",
    full: p1Living,
    alt: "Living room with a staircase, wooden shelving and grey sofa",
  },
  {
    title: "I have a home to finish",
    text: "We design every room: living, dining, kitchen, bedrooms and pooja, complete with lighting, colours and furniture.",
    src: startFinish,
    slug: "project-4",
    full: p4Living,
    alt: "Finished living room with a cane-sided sofa and marigold wingback chair",
  },
];

export default function Home() {
  return (
    <>
      <Hero>
        <div
          className={`${container} grid items-end gap-12 pt-12 lg:min-h-[calc(100svh-5rem)] ${columns}`}
        >
          <div className="lg:self-center lg:pb-12">
            <h1 className="text-[clamp(3.25rem,8.2vw,7.5rem)] leading-[0.9] tracking-[-0.035em] text-heading">
              Spaces that shape your life
            </h1>
            <p className="mt-6 text-xl">
              Architecture and interior design across India
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-8 gap-y-4">
              <a
                href="#contact"
                className="rounded-full bg-ruby px-6 py-3.5 font-medium text-white transition-colors hover:bg-burgundy"
              >
                Let’s talk
              </a>
              <a
                href="#projects"
                className="py-2 font-medium text-strong underline decoration-accent decoration-2 underline-offset-8 hover:text-accent"
              >
                See our projects
              </a>
            </div>
          </div>
          <div className={`mx-auto w-full max-w-sm ${doorWidth}`}>
            <Doorway />
          </div>
        </div>
      </Hero>

      <section className="on-dark bg-burgundy py-20 text-white lg:py-28">
        <div className={`${container} grid gap-12 ${columns}`}>
          <div className="flex flex-col justify-between gap-12">
            <div>
              <SectionHeading
                onDark
                title="We design spaces, inside and out"
              />
              <p className="mt-6 max-w-xl text-lg text-pretty">
                We design residential, commercial and hospitality spaces across
                India, and stay with you from the first idea to the finished
                rooms.
              </p>
            </div>
            <dl className="border-b border-white/25">
              {promises.map((item) => (
                <div
                  key={item.title}
                  className="grid gap-1 border-t border-white/25 py-5 sm:grid-cols-[11rem_1fr] sm:gap-6"
                >
                  <dt className="font-display text-xl font-bold">
                    {item.title}
                  </dt>
                  <dd>{item.text}</dd>
                </div>
              ))}
            </dl>
          </div>
          <div className={`relative w-full lg:ml-auto ${doorWidth}`}>
            <Image
              src={staircase}
              alt="Dining table with green chairs beneath a curved staircase and a painted leaf mural"
              sizes="(min-width: 1280px) 512px, (min-width: 1024px) 42vw, 100vw"
              placeholder="blur"
              className="h-full w-full object-cover"
            />
            <GalleryButton slug="project-2" photo={staircase} />
          </div>
        </div>
      </section>

      <section className="bg-tint py-20 lg:py-28">
        <div
          className={`${container} grid items-center gap-12 ${columns}`}
        >
          <SectionHeading
            title="The people behind the door"
            text="Suhruth and Sadhana lead Dwar Designs."
          />
          <div className={`w-full lg:ml-auto ${doorWidth}`}>
            <People />
          </div>
        </div>
      </section>

      <section className="py-20 lg:py-28">
        <div className={container}>
          <SectionHeading
            title="Where are you starting from?"
            text="Choose the help you need, or let us look after the whole home."
          />
          <ul className="mt-12 grid gap-10 md:grid-cols-3 md:gap-6">
            {starts.map((start) => (
              <li key={start.title}>
                <div className="relative">
                  <Image
                    src={start.src}
                    alt={start.alt}
                    sizes="(min-width: 1280px) 390px, (min-width: 768px) 33vw, 100vw"
                    placeholder="blur"
                    className="w-full"
                  />
                  <GalleryButton slug={start.slug} photo={start.full} />
                </div>
                <h3 className="mt-5 text-2xl leading-tight text-title">
                  {start.title}
                </h3>
                <p className="mt-2 text-pretty">{start.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section id="projects" className="on-dark bg-slate pt-20 text-white lg:pt-32">
        <div className={container}>
          <h2 className="text-center text-4xl leading-[1.02] sm:text-5xl lg:text-6xl">
            Four homes, four personalities
          </h2>
          <ul className="mt-16 grid grid-cols-2 gap-x-4 gap-y-12 lg:mt-24 lg:grid-cols-4 lg:gap-6">
            {projects.map((project) => (
              <li key={project.slug}>
                <Link
                  href={`/projects/${project.slug}`}
                  prefetch
                  className="group flex h-full flex-col"
                >
                  <span className="mb-5 block text-center text-balance">
                    <span className="block font-display text-2xl font-bold underline-offset-8 group-hover:underline">
                      {project.name}
                    </span>
                    <span className="mt-1 block text-white/80">
                      {project.summary}
                    </span>
                  </span>
                  <span
                    className={`arch mt-auto block overflow-hidden ${project.colour}`}
                  >
                    <Image
                      src={project.door.src}
                      alt={project.door.alt}
                      sizes="(min-width: 1280px) 290px, (min-width: 1024px) 25vw, 50vw"
                      placeholder="blur"
                      className="arch aspect-[2/3] w-full origin-bottom object-cover transition-transform duration-500 ease-out group-hover:scale-[0.93]"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="bg-tint py-20 lg:py-32">
        <div className={container}>
          <SectionHeading
            title="From drawing to finished look"
            text="The front of Project 1, as drawn for construction and as rendered."
          />
          <div className="mt-12 grid gap-8 md:grid-cols-[837fr_1180fr] md:gap-6">
            <figure>
              <div className="relative">
                <Image
                  src={drawing}
                  alt="Front elevation drawing of the villa with dimensions and level marks"
                  sizes="(min-width: 768px) 42vw, 100vw"
                  className="w-full border border-line md:aspect-[837/908]"
                />
                <GalleryButton slug="project-1" photo={drawing} />
              </div>
              <figcaption className="mt-3">Construction drawing</figcaption>
            </figure>
            <figure>
              <div className="relative">
                <Image
                  src={render}
                  alt="Daylight render of the same concrete villa with a framed balcony"
                  sizes="(min-width: 768px) 58vw, 100vw"
                  placeholder="blur"
                  className="w-full object-cover md:aspect-[1180/908]"
                />
                <GalleryButton slug="project-1" photo={render} />
              </div>
              <figcaption className="mt-3">Render</figcaption>
            </figure>
          </div>
        </div>
      </section>

      <section id="process" className={`${container} py-20 lg:py-32`}>
        <StairHeading />
        <div className="mt-16 lg:mt-28">
          <Steps />
        </div>
      </section>

      <section className="bg-burgundy py-20 text-white lg:py-28">
        <div className={container}>
          <SectionHeading onDark title="What you will have in hand" />
          <div className="mt-14">
            <Deliverables />
          </div>
        </div>
      </section>

      <section id="questions" className="bg-tint py-20 lg:py-32">
        <div className={container}>
          <SectionHeading
            title="Your questions, answered"
            text="The full details come with your proposal."
          />
          <dl className="mt-14 grid gap-x-10 gap-y-10 md:grid-cols-2">
            {questions.map((item) => (
              <div key={item.question} className="border-t-4 border-edge pt-5">
                <dt className="font-display text-2xl leading-tight font-bold text-title">
                  {item.question}
                </dt>
                <dd className="mt-2 max-w-prose text-lg text-pretty">
                  {item.answer}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
    </>
  );
}

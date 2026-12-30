import { studio } from "@/content/studio";

const label = "font-sans text-base font-normal text-gunmetal";
const detail =
  "block py-1.5 whitespace-nowrap decoration-ruby decoration-2 underline-offset-8 hover:underline";

/**
 * The page ends at the studio's front door: the logo's arch, with a name board
 * hung from a nail. The board sways when the door is hovered; see globals.css.
 */
export function Contact() {
  return (
    <section id="contact" className="px-5 pt-20 sm:px-8 lg:pt-28">
      <div className="arch mx-auto max-w-4xl bg-edge pt-3 pr-3 sm:pt-5 sm:pr-5">
        <div className="front-door arch relative bg-ruby px-4 pt-16 pb-16 sm:pt-20 sm:pb-24">
          <div className="name-board mx-auto max-w-lg scheme-light lg:max-w-2xl">
            {/* The nail, and a cord down to a hole near each end of the board */}
            <svg
              viewBox="0 0 300 80"
              aria-hidden
              className="relative z-10 mx-auto -mb-5 block w-[84%] overflow-visible sm:-mb-6"
            >
              <circle cx="6" cy="74" r="4" className="fill-ruby" />
              <circle cx="294" cy="74" r="4" className="fill-ruby" />
              <path
                d="M6 74 150 5 294 74"
                vectorEffect="non-scaling-stroke"
                className="fill-none stroke-ink stroke-2"
              />
              <circle cx="150" cy="5" r="4" className="fill-ink" />
            </svg>
            <div className="bg-white px-5 pt-14 pb-9 text-center text-ink shadow-[0.5rem_0.5rem_0_var(--color-burgundy)] sm:px-12 sm:pt-16 sm:pb-11">
              <h2 className="text-[clamp(3.5rem,13vw,6.75rem)] leading-[0.88] tracking-[-0.035em] text-burgundy">
                Knock <br />
                anytime
              </h2>
              <dl className="mt-9 flex flex-col items-center gap-5 border-t border-silver pt-7 font-display text-[clamp(1rem,5.6vw,1.5rem)] font-bold sm:mt-11 lg:flex-row lg:items-start lg:justify-between lg:text-left">
                <div>
                  <dt className={label}>Email</dt>
                  <dd>
                    <a href={`mailto:${studio.email}`} className={detail}>
                      {studio.email}
                    </a>
                  </dd>
                </div>
                <div>
                  <dt className={label}>Call</dt>
                  {studio.phones.map((phone) => (
                    <dd key={phone.href}>
                      <a href={phone.href} className={detail}>
                        {phone.label}
                      </a>
                    </dd>
                  ))}
                </div>
              </dl>
            </div>
          </div>
          <span
            aria-hidden
            className="absolute right-6 bottom-[17%] h-32 w-1.5 bg-white max-md:hidden lg:right-8"
          />
        </div>
      </div>
    </section>
  );
}

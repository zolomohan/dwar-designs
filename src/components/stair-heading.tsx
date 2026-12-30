/**
 * "Your project, step by step", with the words climbing a flight of stairs to
 * the door from the logo. The stairs are drawn by `.stair` in globals.css.
 */
export function StairHeading() {
  return (
    <h2 className="flex flex-wrap items-end text-[min(2.25rem,9.8vw)] leading-none text-title sm:text-5xl lg:flex-nowrap lg:justify-center">
      <span className="basis-full pb-2 lg:hidden">Your project, </span>
      <span className="stair hidden lg:block">Your project, </span>
      <span className="stair [--level:1]">step </span>
      <span className="stair [--level:2]">by </span>
      <span className="stair [--level:3]">step</span>
      <span aria-hidden className="stair [--level:4]">
        <svg viewBox="0 0 42 60" className="mx-auto h-[1.15em]">
          <path d="M0 60V21a21 21 0 0 1 42 0v39z" className="fill-edge" />
          <path d="M0 60V22.7a19.6 20 0 0 1 39.2 0V60z" className="fill-ruby" />
          <path d="M33 31v11" strokeWidth="2" className="stroke-white" />
        </svg>
      </span>
    </h2>
  );
}

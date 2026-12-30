import Image, { type ImageProps, type StaticImageData } from "next/image";

/** The logo in its light and dark versions. The theme decides which one shows. */
export function Logo({
  light,
  dark,
  alt,
  className = "",
  ...rest
}: Omit<ImageProps, "src"> & { light: StaticImageData; dark: StaticImageData }) {
  return (
    <>
      <Image
        {...rest}
        src={light}
        alt={alt}
        className={`${className} dark:hidden`}
      />
      <Image
        {...rest}
        src={dark}
        alt={alt}
        className={`${className} hidden dark:block`}
      />
    </>
  );
}

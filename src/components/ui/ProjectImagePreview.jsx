import { useRef } from "react";
import ImageLightbox from "./project-media/ImageLightbox";

export default function ProjectImagePreview({
  alt,
  eager = false,
  frameClassName = "",
  image,
  imageClassName = "h-auto w-full",
  title,
}) {
  const dialogRef = useRef(null);
  const triggerRef = useRef(null);

  return (
    <>
      <button
        ref={triggerRef}
        type="button"
        onClick={() => dialogRef.current?.showModal()}
        className={"block w-full cursor-zoom-in overflow-hidden bg-slate-950 text-left focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-500 " + frameClassName}
        aria-label={"View " + title + " fullscreen"}
        aria-haspopup="dialog"
      >
        <img
          src={image}
          alt={alt}
          className={imageClassName}
          decoding="async"
          loading={eager ? "eager" : "lazy"}
        />
      </button>

      <ImageLightbox
        dialogRef={dialogRef}
        title={title}
        onClose={() => triggerRef.current?.focus({ preventScroll: true })}
      >
        <img
          src={image}
          alt={alt}
          loading="lazy"
          className="max-h-[min(68dvh,42rem)] w-auto max-w-full rounded-md object-contain"
        />
      </ImageLightbox>
    </>
  );
}

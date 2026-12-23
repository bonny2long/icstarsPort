import { getBmRadioScreens } from "./mobileScreens";

const layoutClasses = {
  library: "z-0 translate-x-4 scale-[0.84] opacity-80",
  nowPlaying: "z-20",
  audiobook: "z-10 -translate-x-4 scale-[0.8] opacity-80",
};

export default function MobileProductStack({ images }) {
  const [nowPlaying, library, audiobook] = getBmRadioScreens(images);

  return (
    <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)_minmax(0,0.72fr)] items-center">
      {[library, nowPlaying, audiobook].map(({ key, label, alt, image, crop }) => (
        <figure key={key} className={layoutClasses[key]}>
          <figcaption className="sr-only">{label}</figcaption>
          <div
            className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#05040d] shadow-[0_30px_80px_-30px_rgba(76,29,149,0.9)]"
            style={{ aspectRatio: crop.aspectRatio }}
          >
            <img
              src={image}
              alt={alt}
              className="absolute left-0 top-0 h-auto w-full max-w-none"
              style={{ transform: `translateY(${crop.offsetY})` }}
              decoding="async"
              loading="lazy"
              draggable="false"
            />
          </div>
        </figure>
      ))}
    </div>
  );
}

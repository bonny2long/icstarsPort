import { chefBonBonCrop } from "./mobileScreens";

function MobileAppScreen({ className, screen }) {
  return (
    <figure className={className}>
      <figcaption className="sr-only">{screen.label}</figcaption>
      <div
        className="relative overflow-hidden rounded-[1.6rem] border border-white/15 bg-[#11100f] shadow-[0_30px_80px_-30px_rgba(209,117,87,0.72)]"
        style={{ aspectRatio: chefBonBonCrop.aspectRatio }}
      >
        <img
          src={screen.image}
          alt={screen.alt}
          className="absolute left-0 top-0 h-auto w-full max-w-none"
          style={{ transform: `translateY(${chefBonBonCrop.offsetY})` }}
          decoding="async"
          loading="lazy"
          draggable="false"
        />
      </div>
    </figure>
  );
}

export default function MobileAppShowcase({ screens }) {
  const primary = screens.find((screen) => screen.primary) ?? screens[0];

  return (
    <div className="grid grid-cols-[minmax(0,0.78fr)_minmax(0,1fr)_minmax(0,0.78fr)] items-center">
      {screens.map((screen, index) => (
        <MobileAppScreen
          key={screen.label}
          className={
            screen === primary
              ? "z-20"
              : index === 0
                ? "z-0 translate-x-5 scale-[0.84] opacity-80"
                : "z-10 -translate-x-5 scale-[0.82] opacity-80"
          }
          screen={screen}
        />
      ))}
    </div>
  );
}

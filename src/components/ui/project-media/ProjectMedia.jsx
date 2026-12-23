import MobileProductStack from "./MobileProductStack";
import MobileAppShowcase from "./MobileAppShowcase";
import ProductCanvas from "./ProductCanvas";
import ProductScreenshot from "./ProductScreenshot";

export function SystemMap({ project, light = false }) {
  return (
    <span
      aria-label={project.imageAlt}
      className={`block min-w-0 p-3 sm:p-6 ${light ? "text-slate-950" : "text-white"}`}
      role="img"
    >
      <span className={`block text-xs font-semibold ${light ? "text-teal-800" : "text-teal-200"}`}>
        {project.visualTitle}
      </span>
      <span className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
        {project.visualLabels?.map((label, index) => (
          <span
            key={label}
            className={`rounded-lg border px-2 py-3 text-center text-sm font-semibold wrap-anywhere sm:px-3 sm:py-4 ${
              light
                ? "border-slate-200 bg-white text-slate-800"
                : index === 2
                  ? "border-violet-300/45 bg-violet-300/15 text-violet-100"
                  : "border-white/12 bg-white/6 text-slate-200"
            }`}
          >
            {label}
          </span>
        ))}
      </span>
    </span>
  );
}

export default function ProjectMedia({ project, variant = "hero" }) {
  const media = project.media ?? {};
  const isCard = variant === "card";
  const compact = variant !== "hero";
  const cardCanvas = "grid aspect-[16/10] place-items-center rounded-[1.25rem] p-3 sm:p-4";
  const canvasClassName = isCard
    ? cardCanvas
    : compact
      ? "rounded-[1.25rem] p-3 sm:p-5"
      : "rounded-[1.5rem] p-3 sm:p-5 lg:p-7";
  const mobileCanvasClassName = isCard
    ? cardCanvas
    : compact
      ? "rounded-[1.25rem] px-3 py-5 sm:px-5"
      : "rounded-[1.5rem] px-5 py-8 sm:px-8 sm:py-10";

  if (media.kind === "mobile-stack" || media.kind === "mobile-showcase") {
    return (
      <ProductCanvas className={mobileCanvasClassName} tone={media.tone}>
        <div className={isCard ? "w-full max-w-[75%]" : "min-w-0"}>
          {media.kind === "mobile-stack" ? (
            <MobileProductStack images={media.images} />
          ) : (
            <MobileAppShowcase screens={media.screens} />
          )}
        </div>
      </ProductCanvas>
    );
  }

  return (
    <ProductCanvas className={canvasClassName} tone={media.tone}>
      {project.image ? (
        <ProductScreenshot
          alt={project.imageAlt}
          className={isCard ? "w-full" : ""}
          frameClassName={isCard ? "aspect-video" : compact ? media.indexAspect : ""}
          image={project.image}
          imageClassName={
            compact
              ? "h-full w-full object-cover " + (media.objectPosition ?? "object-top")
              : "h-auto w-full"
          }
          title={project.shortTitle ?? project.title}
        />
      ) : (
        <SystemMap project={project} />
      )}
    </ProductCanvas>
  );
}

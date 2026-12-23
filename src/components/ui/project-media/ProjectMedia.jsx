import MobileProductStack from "./MobileProductStack";
import MobileAppShowcase from "./MobileAppShowcase";
import ProductCanvas from "./ProductCanvas";
import ProductScreenshot from "./ProductScreenshot";

function SystemMap({ project }) {
  return (
    <div
      aria-label={project.imageAlt}
      className="min-w-0 p-3 text-white sm:p-6"
      role="img"
    >
      <p className="text-xs font-semibold text-teal-200">{project.visualTitle}</p>
      <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-3">
        {project.visualLabels?.map((label, index) => (
          <div
            key={label}
            className={
              index === 2
                ? "border border-violet-300/45 bg-violet-300/15 px-2 py-3 text-center text-sm font-semibold wrap-anywhere text-violet-100 sm:px-3 sm:py-4"
                : "border border-white/12 bg-white/6 px-2 py-3 text-center text-sm font-semibold wrap-anywhere text-slate-200 sm:px-3 sm:py-4"
            }
          >
            {label}
          </div>
        ))}
      </div>
    </div>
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
            <MobileProductStack compact={compact} images={media.images} />
          ) : (
            <MobileAppShowcase compact={compact} screens={media.screens} />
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

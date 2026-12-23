import MobileProductStack from "./MobileProductStack";
import MobileAppShowcase from "./MobileAppShowcase";
import ProductCanvas from "./ProductCanvas";
import ProductScreenshot from "./ProductScreenshot";

function SystemMap({ project }) {
  return (
    <div
      aria-label={project.imageAlt}
      className="flex min-w-0 flex-col justify-between p-3 text-white sm:min-h-[20rem] sm:p-6"
      role="img"
    >
      <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-[0.62rem] font-semibold uppercase tracking-[0.24em] text-teal-200 sm:justify-between">
        <span>{project.visualTitle ?? "System map"}</span>
        <span className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-2.5 py-1 text-emerald-200">
          {project.visualBadge ?? project.status ?? "Architecture"}
        </span>
      </div>
      <div className="my-6 grid grid-cols-2 gap-2 sm:gap-3">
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
      <p className="border-t border-white/10 pt-4 text-xs leading-5 text-slate-400">
        {project.visualFooter ?? project.workMeta}
      </p>
    </div>
  );
}

export default function ProjectMedia({ project, variant = "hero" }) {
  const media = project.media ?? {};
  const isIndex = variant === "index";
  const canvasClassName = isIndex
    ? "rounded-[1.25rem] p-3 sm:p-5"
    : "rounded-[1.5rem] p-3 sm:p-5 lg:p-7";

  if (media.kind === "mobile-stack") {
    return (
      <ProductCanvas
        className={
          isIndex
            ? "rounded-[1.25rem] px-3 py-5 sm:px-5"
            : "rounded-[1.5rem] px-5 py-8 sm:px-8 sm:py-10"
        }
        tone="violet"
      >
        <MobileProductStack compact={isIndex} images={media.images} />
      </ProductCanvas>
    );
  }

  if (media.kind === "mobile-showcase") {
    return (
      <ProductCanvas
        className={
          isIndex
            ? "rounded-[1.25rem] px-3 py-5 sm:px-5"
            : "rounded-[1.5rem] px-5 py-8 sm:px-8 sm:py-10"
        }
        tone={media.tone}
      >
        <MobileAppShowcase compact={isIndex} screens={media.screens} />
      </ProductCanvas>
    );
  }

  return (
    <ProductCanvas className={canvasClassName} tone={media.tone}>
      {project.image ? (
        <ProductScreenshot
          alt={project.imageAlt}
          frameClassName={isIndex ? media.indexAspect : ""}
          image={project.image}
          imageClassName={
            isIndex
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

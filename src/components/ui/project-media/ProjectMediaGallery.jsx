import ProjectMedia from "./ProjectMedia";
import ProductCanvas from "./ProductCanvas";
import ProductScreenshot from "./ProductScreenshot";

export default function ProjectMediaGallery({ project }) {
  const headingId = project.slug + "-media-heading";
  const tone = project.media?.tone;
  const usesLightCanvas = tone === "sand";

  return (
    <section className="min-w-0" aria-labelledby={headingId}>
      <h2 id={headingId} className="scroll-mt-32 text-2xl font-semibold tracking-tight text-slate-950 sm:text-3xl">
        Product workflow
      </h2>
      <div className="mt-4">
        <ProjectMedia project={project} variant="hero" />
        {project.visualCaption ? (
          <p className="mt-3 max-w-prose text-sm leading-6 text-slate-700">{project.visualCaption}</p>
        ) : null}
      </div>
      {project.gallery?.length ? (
        <ul
          aria-label="Supporting screens"
          className="mt-6 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-3 sm:grid sm:grid-cols-2 sm:gap-5 sm:overflow-visible sm:pb-0 lg:grid-cols-3"
        >
          {project.gallery.map((item) => (
            <li key={item.title} className="w-[86%] min-w-0 shrink-0 snap-start sm:w-auto">
              <ProductCanvas className="h-full rounded-[1.25rem] p-3 sm:p-4" tone={tone}>
                <ProductScreenshot
                  alt={item.alt}
                  caption={item.caption}
                  captionClassName={usesLightCanvas ? "text-slate-700" : "text-slate-200"}
                  frameClassName={item.frameClassName}
                  image={item.image}
                  imageClassName={item.imageClassName}
                  title={item.title}
                />
              </ProductCanvas>
            </li>
          ))}
        </ul>
      ) : null}
    </section>
  );
}

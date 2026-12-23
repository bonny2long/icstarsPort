import { SystemMap } from "./ProjectMedia";
import { chefBonBonCrop, getBmRadioScreens } from "./mobileScreens";
import WorkflowShowcase from "./WorkflowShowcase";

function getSlides(project) {
  const { media } = project;
  if (media.kind === "mobile-stack" || media.kind === "mobile-showcase") {
    const screens = media.kind === "mobile-stack"
      ? getBmRadioScreens(media.images)
      : media.screens.map((screen) => ({ ...screen, crop: chefBonBonCrop }));
    const primary = screens.find((screen) => screen.primary) ?? screens[0];

    return [
      primary,
      ...screens.filter((screen) => screen !== primary),
    ].map((screen) => ({
      ...screen,
      title: screen.label,
      caption: screen === primary ? project.visualCaption : screen.caption,
    })).concat(
      (project.gallery ?? []).map((screen) => ({ ...screen, crop: chefBonBonCrop })),
    );
  }

  const caption = project.visualCaption;
  const lead = project.image
    ? { title: project.workflowTitle, image: project.image, alt: project.imageAlt, caption }
    : {
        title: project.visualTitle,
        caption,
        content: <SystemMap project={project} light />,
      };

  return [lead, ...(project.gallery ?? [])];
}

export default function ProjectWorkflow({ project }) {
  const variant = project.media.kind.startsWith("mobile") ? "mobile" : "desktop";

  return (
    <WorkflowShowcase
      key={project.slug}
      slides={getSlides(project)}
      headingId={project.slug + "-media-heading"}
      variant={variant}
    />
  );
}

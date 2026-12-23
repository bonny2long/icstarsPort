import { createElement } from "react";
import PretextHeading from "./PretextHeading";

export default function SectionIntro({
  align = "left",
  className = "",
  eyebrow,
  eyebrowClassName = "",
  experimental = false,
  subtitle,
  subtitleClassName = "text-slate-600",
  titleClassName = "",
  title,
  titleAs = "h2",
  titleSizes,
}) {
  const alignment = align === "center" ? "mx-auto text-center" : "text-left";

  return (
    <div className={`min-w-0 max-w-3xl ${alignment} ${className}`}>
      {eyebrow ? (
        <p
          className={`mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-slate-500 ${eyebrowClassName}`}
        >
          {eyebrow}
        </p>
      ) : null}

      {experimental ? (
        <PretextHeading
          as={titleAs}
          className={`text-slate-950 ${titleClassName}`}
          lineClassName="tracking-tight"
          sizes={titleSizes}
          text={title}
        />
      ) :
        createElement(
          titleAs,
          {
            className: `text-3xl font-semibold tracking-tight text-slate-950 sm:text-4xl max-sm:text-balance ${titleClassName}`,
          },
          title,
        )}

      {subtitle ? (
        <p
          className={`mt-5 max-w-2xl text-base leading-7 sm:text-lg ${subtitleClassName}`}
        >
          {subtitle}
        </p>
      ) : null}
    </div>
  );
}

import { ArrowLeft, ArrowRight, X } from "lucide-react";
import { useId } from "react";
import type { ReactNode, RefObject } from "react";

interface ImageLightboxProps {
  dialogRef: RefObject<HTMLDialogElement | null>;
  title: string;
  caption?: string;
  children: ReactNode;
  counter?: string;
  onStep?: (direction: -1 | 1) => void;
  onClose?: () => void;
}

const controlClass = "inline-flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/20 text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white";

export default function ImageLightbox({
  dialogRef,
  title,
  caption,
  children,
  counter,
  onStep,
  onClose,
}: ImageLightboxProps) {
  const titleId = useId();

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      onKeyDown={(event) => {
        if (onStep && (event.key === "ArrowLeft" || event.key === "ArrowRight")) {
          event.preventDefault();
          event.stopPropagation();
          onStep(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
      className="workflow-lightbox m-auto max-h-[calc(100dvh-1.5rem)] w-[calc(100%-1.5rem)] max-w-6xl overflow-y-auto overscroll-contain rounded-2xl border border-white/15 bg-slate-950 p-0 text-white shadow-2xl backdrop:bg-slate-950/85 backdrop:backdrop-blur-sm sm:max-h-[calc(100dvh-3rem)] sm:w-[calc(100%-3rem)]"
    >
      <header className="flex items-center justify-between gap-4 border-b border-white/15 px-4 py-3 sm:px-6">
        <h3 id={titleId} aria-live="polite" className="min-w-0 text-base font-semibold wrap-anywhere sm:text-lg">
          {title}
        </h3>
        <button
          type="button"
          autoFocus
          aria-label="Close fullscreen"
          className={controlClass}
          onClick={() => dialogRef.current?.close()}
        >
          <X aria-hidden="true" className="size-5" />
        </button>
      </header>

      <div className="grid min-w-0 place-items-center bg-slate-900 px-3 py-4 sm:p-6">
        {children}
      </div>

      {caption || onStep ? (
        <footer className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-white/15 px-4 py-3 sm:px-6">
          <p className="min-w-0 flex-1 basis-56 text-sm leading-6 text-slate-200" aria-live="polite">
            {caption}
          </p>
          {onStep ? (
            <div className="flex shrink-0 items-center gap-2">
              <button type="button" aria-label="Previous screen" className={controlClass} onClick={() => onStep(-1)}>
                <ArrowLeft aria-hidden="true" className="size-5" />
              </button>
              <span className="min-w-14 text-center text-sm font-semibold text-slate-200 tabular-nums">{counter}</span>
              <button type="button" aria-label="Next screen" className={controlClass} onClick={() => onStep(1)}>
                <ArrowRight aria-hidden="true" className="size-5" />
              </button>
            </div>
          ) : null}
        </footer>
      ) : null}
    </dialog>
  );
}

import { ArrowLeft, ArrowRight, Maximize2 } from "lucide-react";
import { useCallback, useEffect, useRef, useState } from "react";
import type { KeyboardEvent, ReactNode } from "react";
import ImageLightbox from "./ImageLightbox";

type Variant = "desktop" | "mobile";

interface SlideBase {
  title: string;
  caption?: string;
  variant?: Variant;
}

type WorkflowSlide = SlideBase & (
  | { image: string; alt: string; crop?: { aspectRatio: number; offsetY: string }; content?: never }
  | { content: ReactNode; image?: never; alt?: never; crop?: never }
);

interface WorkflowShowcaseProps {
  slides: WorkflowSlide[];
  headingId: string;
  variant?: Variant;
}

const buttonClass = "inline-flex min-h-11 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-sm font-semibold text-slate-800 shadow-sm hover:border-teal-300 hover:bg-teal-50 hover:text-teal-950 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700";

function slideNumber(index: number) {
  return String(index + 1).padStart(2, "0");
}

function revealSelectedTab(row: HTMLDivElement) {
  const tab = row.querySelector('[aria-pressed="true"]');
  if (!tab || !row.clientWidth || row.scrollWidth <= row.clientWidth) return;

  const rowBounds = row.getBoundingClientRect();
  const tabBounds = tab.getBoundingClientRect();
  const left = tabBounds.left - rowBounds.left - 8;
  const right = tabBounds.right - rowBounds.right + 24;

  if (left < 0 || right > 0) row.scrollBy({ left: left < 0 ? left : right });
}

function SlideMedia({
  slide,
  variant,
  fullscreen = false,
  eager = false,
}: {
  slide: WorkflowSlide;
  variant: Variant;
  fullscreen?: boolean;
  eager?: boolean;
}) {
  if (!slide.image) {
    return (
      <span className={"block w-full max-w-3xl" + (fullscreen ? " rounded-xl bg-slate-50" : "")}>
        {slide.content}
      </span>
    );
  }

  if (slide.crop) {
    return (
      <span
        className={`relative block overflow-hidden rounded-xl border border-slate-300 bg-slate-950 shadow-sm ${
          fullscreen
            ? "[--screen-height:min(63dvh,36rem)]"
            : "[--screen-height:clamp(14rem,80vw,21rem)] md:[--screen-height:clamp(19rem,39vw,29rem)]"
        }`}
        style={{
          aspectRatio: slide.crop.aspectRatio,
          width: `min(100%, calc(var(--screen-height) * ${slide.crop.aspectRatio}))`,
        }}
      >
        <img
          src={slide.image}
          alt={slide.alt}
          className="absolute inset-x-0 top-0 h-auto w-full max-w-none"
          style={{ transform: `translateY(${slide.crop.offsetY})` }}
          draggable={false}
          decoding="async"
          loading={eager ? "eager" : "lazy"}
        />
      </span>
    );
  }

  return (
    <img
      src={slide.image}
      alt={slide.alt}
      className={`max-h-full max-w-full rounded-md object-contain ${
        fullscreen ? "max-h-[min(64dvh,42rem)] w-auto" : variant === "mobile" ? "h-full w-auto" : "h-full w-full"
      }`}
      draggable={false}
      decoding="async"
      loading={eager ? "eager" : "lazy"}
    />
  );
}

function SlideFrame({
  slide,
  variant,
  onOpen,
  onSwipe,
  animate = false,
}: {
  slide: WorkflowSlide;
  variant: Variant;
  onOpen: (button: HTMLButtonElement) => void;
  onSwipe?: (direction: -1 | 1) => void;
  animate?: boolean;
}) {
  const swipeStart = useRef<{ id: number; x: number; y: number } | null>(null);
  const didSwipe = useRef(false);
  const sizing = !slide.image
    ? "min-h-56 md:min-h-72"
    : variant === "mobile"
      ? "h-[clamp(16rem,92vw,24rem)] md:h-[clamp(22rem,44vw,32rem)]"
      : "h-[clamp(10rem,54vw,22rem)] md:h-[clamp(20rem,49vw,34rem)]";

  return (
    <button
      type="button"
      aria-label={`View ${slide.title} fullscreen`}
      aria-haspopup="dialog"
      onPointerDown={(event) => {
        didSwipe.current = false;
        swipeStart.current = onSwipe && event.isPrimary && event.pointerType === "touch" &&
          window.matchMedia("(width < 48rem)").matches
          ? { id: event.pointerId, x: event.clientX, y: event.clientY }
          : null;
      }}
      onPointerCancel={() => { swipeStart.current = null; }}
      onPointerUp={(event) => {
        const start = swipeStart.current;
        swipeStart.current = null;
        if (start?.id !== event.pointerId) return;

        const x = event.clientX - start.x;
        const y = event.clientY - start.y;
        if (Math.abs(x) < 36 || Math.abs(x) <= Math.abs(y)) return;

        didSwipe.current = true;
        onSwipe?.(x < 0 ? 1 : -1);
      }}
      onClick={(event) => {
        if (event.detail === 0 || !didSwipe.current) onOpen(event.currentTarget);
        didSwipe.current = false;
      }}
      className={`flex w-full min-w-0 cursor-zoom-in items-center justify-center overflow-hidden bg-slate-50/70 p-3 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 sm:p-5 md:p-6 ${onSwipe ? "[touch-action:pan-y_pinch-zoom] md:touch-auto" : ""} ${sizing}`}
    >
      <span
        key={slide.title}
        className={`flex size-full min-h-0 min-w-0 items-center justify-center ${animate ? "motion-safe:animate-[workflow-enter_160ms_ease-out]" : ""}`}
      >
        <SlideMedia slide={slide} variant={variant} eager />
      </span>
    </button>
  );
}

export default function WorkflowShowcase({
  slides,
  headingId,
  variant = "desktop",
}: WorkflowShowcaseProps) {
  const [index, setIndex] = useState(0);
  const [tabsContinue, setTabsContinue] = useState(false);
  const rootRef = useRef<HTMLElement>(null);
  const tabRowRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const openerRef = useRef<HTMLButtonElement>(null);
  const fullscreenRef = useRef<HTMLButtonElement>(null);
  const hovered = useRef(false);
  const count = slides.length;
  const slide = slides[index];
  const counter = `${slideNumber(index)} / ${String(count).padStart(2, "0")}`;

  const step = useCallback((direction: -1 | 1) => {
    if (count > 1) setIndex((current) => (current + direction + count) % count);
  }, [count]);

  useEffect(() => {
    const row = tabRowRef.current;
    if (!row) return;

    const updateFade = () => setTabsContinue(row.scrollWidth - row.clientWidth - row.scrollLeft > 1);

    const observer = new ResizeObserver(() => {
      updateFade();
      revealSelectedTab(row);
    });
    observer.observe(row);
    for (const tab of row.children) observer.observe(tab);
    row.addEventListener("scroll", updateFade, { passive: true });

    return () => {
      observer.disconnect();
      row.removeEventListener("scroll", updateFade);
    };
  }, [count]);

  useEffect(() => {
    if (tabRowRef.current) revealSelectedTab(tabRowRef.current);
  }, [index]);

  useEffect(() => {
    function handleHoverKey(event: globalThis.KeyboardEvent) {
      const target = event.target;
      if (
        count < 2 || !hovered.current || event.defaultPrevented || event.altKey ||
        event.ctrlKey || event.metaKey || event.shiftKey || dialogRef.current?.open ||
        (target instanceof HTMLElement &&
          (rootRef.current?.contains(target) || target.closest("input, textarea, select, [contenteditable], a, button")))
      ) return;
      if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
      event.preventDefault();
      step(event.key === "ArrowLeft" ? -1 : 1);
    }

    window.addEventListener("keydown", handleHoverKey);
    return () => window.removeEventListener("keydown", handleHoverKey);
  }, [count, step]);

  function handleKeys(event: KeyboardEvent<HTMLElement>) {
    if (count < 2 || dialogRef.current?.open || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const target = event.target;
    const selector = target instanceof HTMLElement ? target.closest("[data-workflow-selector]") : null;
    let next;

    if (selector && (event.key === "Home" || event.key === "End")) {
      next = event.key === "Home" ? 0 : count - 1;
    } else if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
      const direction = event.key === "ArrowLeft" ? -1 : 1;
      next = (index + direction + count) % count;
    } else {
      return;
    }

    event.preventDefault();
    setIndex(next);
    const nextButton = selector?.children[next];
    if (nextButton instanceof HTMLButtonElement) nextButton.focus({ preventScroll: true });
  }

  function openLightbox(element: HTMLButtonElement) {
    openerRef.current = element;
    dialogRef.current?.showModal();
  }

  if (!slide) return null;

  return (
    <section
      ref={rootRef}
      aria-labelledby={headingId}
      className="min-w-0"
      onKeyDown={handleKeys}
      onPointerEnter={(event) => { hovered.current = event.pointerType === "mouse"; }}
      onPointerLeave={() => { hovered.current = false; }}
    >
      <h2 id={headingId} className="scroll-mt-24 text-2xl font-semibold tracking-tight text-slate-950 sm:scroll-mt-28 sm:text-3xl">
        Product workflow
      </h2>

      <div className="mt-4 min-w-0 overflow-hidden rounded-2xl border border-slate-200/80 bg-white sm:mt-5">
        {count > 1 ? (
          <div className="relative hidden border-b border-slate-200/70 bg-white md:flex">
            <div
              ref={tabRowRef}
              role="group"
              aria-label="Workflow screens"
              data-workflow-selector
              className="flex w-full min-w-0 flex-nowrap items-center gap-1 overflow-x-auto overscroll-x-contain p-2 [scrollbar-width:none] motion-safe:scroll-smooth [&::-webkit-scrollbar]:hidden"
            >
              {slides.map((item, position) => (
                <button
                  key={position}
                  type="button"
                  aria-pressed={index === position}
                  onClick={() => setIndex(position)}
                  className={`flex min-h-10 shrink-0 cursor-pointer items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-[13px] font-semibold whitespace-nowrap focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700 ${
                    index === position
                      ? "border-teal-200 bg-teal-50 text-teal-950"
                      : "border-transparent text-slate-600 hover:bg-slate-50 hover:text-slate-950"
                  }`}
                >
                  <span aria-hidden="true" className="text-xs text-teal-700 tabular-nums">{slideNumber(position)}</span>
                  {item.title}
                </button>
              ))}
            </div>
            {tabsContinue ? <span aria-hidden="true" className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-linear-to-l from-white to-transparent" /> : null}
          </div>
        ) : null}

        <SlideFrame
          slide={slide}
          variant={slide.variant ?? variant}
          onOpen={openLightbox}
          onSwipe={count > 1 ? step : undefined}
          animate={count > 1}
        />

        <div className="grid min-w-0 gap-x-6 gap-y-2 border-t border-slate-200/70 bg-white px-2 py-3 min-[375px]:px-3 sm:px-5 md:grid-cols-[minmax(0,1fr)_auto] md:items-center">
          <div aria-live="polite">
            <p className="text-sm font-semibold wrap-anywhere text-slate-950">{slide.title}</p>
            {slide.caption ? <p className="mt-1 text-sm leading-6 text-slate-700">{slide.caption}</p> : null}
          </div>
          <div className="flex min-w-0 items-center gap-2">
            {count > 1 ? (
              <>
                <div className="hidden shrink-0 items-center gap-1.5 md:flex">
                  <button type="button" aria-label="Previous screen" className={buttonClass + " w-11"} onClick={() => step(-1)}>
                    <ArrowLeft aria-hidden="true" className="size-4" />
                  </button>
                  <span className="min-w-14 text-center text-sm font-semibold text-slate-700 tabular-nums">{counter}</span>
                  <button type="button" aria-label="Next screen" className={buttonClass + " w-11"} onClick={() => step(1)}>
                    <ArrowRight aria-hidden="true" className="size-4" />
                  </button>
                </div>
                <div role="group" aria-label="Screen pagination" data-workflow-selector className="flex min-w-0 flex-1 flex-wrap md:hidden">
                  {slides.map((item, position) => (
                    <button
                      key={position}
                      type="button"
                      aria-label={`Show ${item.title}`}
                      aria-pressed={index === position}
                      onClick={() => setIndex(position)}
                      className="grid h-11 min-w-6 max-w-8 flex-1 place-items-center rounded-full focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-teal-700"
                    >
                      <span aria-hidden="true" className={`h-1.5 rounded-full ${index === position ? "w-4 bg-teal-700" : "w-1.5 bg-slate-500"}`} />
                    </button>
                  ))}
                </div>
              </>
            ) : null}
            <button
              ref={fullscreenRef}
              type="button"
              className={buttonClass + " ml-auto gap-2 px-2.5 min-[375px]:px-3"}
              aria-haspopup="dialog"
              onClick={(event) => openLightbox(event.currentTarget)}
            >
              <Maximize2 aria-hidden="true" className="hidden size-4 text-teal-800 min-[375px]:block" />
              Fullscreen
            </button>
          </div>
        </div>
      </div>

      <ImageLightbox
        dialogRef={dialogRef}
        title={slide.title}
        caption={slide.caption}
        counter={counter}
        onStep={count > 1 ? step : undefined}
        onClose={() => {
          const opener = openerRef.current;
          const target = opener?.isConnected ? opener : fullscreenRef.current;
          target?.focus({ preventScroll: true });
        }}
      >
        <SlideMedia slide={slide} variant={slide.variant ?? variant} fullscreen eager />
      </ImageLightbox>
    </section>
  );
}

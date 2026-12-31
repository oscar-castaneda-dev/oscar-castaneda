import { asset } from "@/assets";
import { XIcon } from "@/components/icons/x";

interface ZoomableImageProps {
  id: string;
  src: string;
  alt: string;
  priority?: boolean;
  class?: string;
}

export function ZoomableImage({
  id,
  src,
  alt,
  priority = false,
  class: className,
}: ZoomableImageProps) {
  return (
    <div class={`relative ${className ?? ""}`}>
      <button
        class="absolute inset-0 size-full cursor-zoom-in focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-foreground"
        type="button"
        command="show-modal"
        commandfor={id}
        aria-label={`Enlarge ${alt}`}
      >
        <img
          class="size-full object-cover"
          src={asset(src)}
          alt=""
          width="1200"
          height="1200"
          loading={priority ? "eager" : "lazy"}
          fetchpriority={priority ? "high" : "auto"}
        />
      </button>
      <dialog
        id={id}
        class="size-full max-w-none max-h-none overflow-hidden overscroll-contain bg-background text-foreground opacity-0 open:opacity-100 starting:open:opacity-0 transition-[opacity,display,overlay] transition-discrete duration-200"
        aria-label={alt}
      >
        {/* The button fills the dialog, so a click anywhere closes it */}
        <button
          class="block size-full p-4 sm:p-8 cursor-zoom-out focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-foreground"
          type="button"
          command="close"
          commandfor={id}
          aria-label="Close"
        >
          <img
            class="size-full object-contain"
            src={asset(src)}
            alt={alt}
            width="1200"
            height="1200"
            loading="lazy"
          />
          <span class="absolute top-4 right-4 grid place-items-center size-10 rounded-full bg-foreground text-background">
            <XIcon size={20} />
          </span>
        </button>
      </dialog>
    </div>
  );
}

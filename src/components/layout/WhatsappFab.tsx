import { whatsappLink } from "@/content/site";
import { WhatsappIcon } from "@/components/ui/icons";

export function WhatsappFab() {
  return (
    <a
      href={whatsappLink()}
      target="_blank"
      rel="noopener"
      aria-label="Chat with Sarika Care on WhatsApp"
      className="group fixed bottom-5 right-5 z-40 grid size-14 place-items-center rounded-full bg-ink text-white shadow-[0_14px_30px_-10px_rgb(20_21_24/0.6)] transition-transform duration-500 ease-out-expo hover:scale-110 md:bottom-7 md:right-7"
    >
      <span aria-hidden className="ping-soft absolute inset-0 rounded-full bg-ink" />
      <WhatsappIcon className="relative size-6" />
      <span className="absolute right-0.5 top-0.5 size-3 rounded-full border-2 border-white bg-accent" />
      <span className="pointer-events-none absolute right-[calc(100%+12px)] whitespace-nowrap rounded-full bg-ink px-3.5 py-2 text-[13px] text-white opacity-0 transition-all duration-500 ease-out-expo group-hover:opacity-100 max-md:hidden">
        Chat with us
      </span>
    </a>
  );
}

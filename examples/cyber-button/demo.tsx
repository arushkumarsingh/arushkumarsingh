import Image from "next/image";
import { ArrowRight } from "lucide-react";
import { CyberButton } from "@/components/ui/cyber-button";

const PRODUCT_URL = "https://contra.com/products/kOgRgKDs-img2-m3-react-gsap-landing-template";
const PRODUCT_IMG = "https://cdn.21st.dev/assets/mirror/b0/b02ad72aa18e5c478cc826fca67e0cace856ffdfbc1f5aedcb2b88b1268ba4c8.png";

export default function Demo() {
  return (
    <div className="relative flex min-h-screen w-full items-center justify-center bg-background p-10 text-foreground">
      <CyberButton>
        Continue
        <ArrowRight
          aria-hidden="true"
          className="size-4 motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:translate-x-1"
        />
      </CyberButton>

      <a
        href={PRODUCT_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="group fixed right-6 bottom-6 z-50 block w-32 overflow-hidden rounded-2xl border border-border bg-background/90 shadow-lg backdrop-blur transition-[width,border-color,box-shadow] duration-500 hover:w-60 hover:border-primary hover:shadow-[0_0_24px_-6px_var(--primary)] focus-visible:w-60 motion-reduce:transition-none"
      >
        <div className="px-4 py-2.5 font-mono text-[10px] font-bold tracking-[0.25em] text-muted-foreground uppercase transition-colors duration-300 group-hover:text-primary">
          extra sauce
        </div>
        <div className="grid grid-rows-[0fr] transition-all duration-500 group-hover:grid-rows-[1fr] group-focus-visible:grid-rows-[1fr] motion-reduce:transition-none">
          <div className="overflow-hidden">
            <div className="w-60 p-3 pt-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 motion-reduce:transition-none">
              <Image
                src={PRODUCT_IMG}
                alt="IMG2M3 — React + GSAP Landing Template"
                width={216}
                height={162}
                unoptimized
                className="aspect-[4/3] w-full rounded-md border border-border object-cover"
              />
              <p className="mt-2 text-[10px] leading-snug text-muted-foreground">The landing template behind this button.</p>
            </div>
          </div>
        </div>
      </a>
    </div>
  );
}

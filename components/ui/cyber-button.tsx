"use client";

import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";

// Based on Cyber Button by @jahed, https://21st.dev/@jahed/components/cyber-button.
const variantGlow = {
  primary: "var(--primary)",
  secondary: "var(--secondary)",
  destructive: "var(--destructive)",
  outline: "color-mix(in oklab, var(--foreground) 70%, transparent)",
};

const cyberButtonVariants = cva(
  "relative inline-flex cursor-pointer select-none items-center justify-center whitespace-nowrap bg-transparent font-mono font-bold uppercase tracking-[0.2em] text-foreground outline-none transition-[box-shadow,transform] duration-300 hover:shadow-[0_0_30px_-6px_var(--cyber-glow)] motion-safe:active:translate-y-px motion-reduce:transition-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:pointer-events-none disabled:opacity-50",
  {
    variants: {
      variant: {
        primary: "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]",
        secondary: "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--foreground)_10%,transparent)]",
        destructive: "shadow-[inset_0_0_0_1px_color-mix(in_oklab,var(--destructive)_30%,transparent)] text-destructive",
        outline: "shadow-[inset_0_0_0_1px_var(--border)]",
      },
      size: {
        sm: "h-9 px-4 text-[10px]",
        default: "h-11 px-7 text-xs",
        lg: "h-14 px-10 text-sm",
        icon: "h-11 w-11 p-0",
      },
    },
    defaultVariants: {
      variant: "primary",
      size: "default",
    },
  }
);

const EDGE =
  "pointer-events-none absolute opacity-50 shadow-[0_0_14px_0_var(--cyber-glow)] from-transparent via-[var(--cyber-glow)] to-transparent transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none";
const HALO =
  "pointer-events-none absolute -inset-16 opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-within:opacity-100 motion-reduce:transition-none [background-image:radial-gradient(color-mix(in_oklab,var(--cyber-glow)_30%,transparent)_1px,transparent_1px)] [background-size:3px_3px] [mask-image:radial-gradient(ellipse_at_center,black_20%,transparent_50%)]";
const TEXTURE =
  "pointer-events-none absolute inset-0 opacity-10 [background-image:radial-gradient(color-mix(in_oklab,var(--foreground)_80%,transparent)_1px,transparent_1px)] [background-size:4px_4px] [mask-image:radial-gradient(ellipse_at_center,transparent_35%,black_100%)]";

function mergeRefs<T>(...refs: NonNullable<React.Ref<T>>[]): React.RefCallback<T> {
  return (node) => {
    const cleanups = refs.map((ref) => {
      if (typeof ref === "function") {
        const cleanup = ref(node);
        return cleanup ?? (() => ref(null));
      }

      ref.current = node;
      return () => {
        ref.current = null;
      };
    });

    return () => cleanups.forEach((cleanup) => cleanup());
  };
}

export interface CyberButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement>, VariantProps<typeof cyberButtonVariants> {
  /** Apply the button styles to a child element, such as a link. */
  asChild?: boolean;
}

const CyberButton = React.forwardRef<HTMLButtonElement, CyberButtonProps>(
  ({ className, variant, size, asChild = false, style, children, ...props }, ref) => {
    const glow = { "--cyber-glow": variantGlow[variant ?? "primary"] } as React.CSSProperties;
    const classes = cn(cyberButtonVariants({ variant, size }), className);

    const frame = (
      <>
        <span aria-hidden data-slot="cyber-button-halo" className={HALO} />
        <span aria-hidden className={cn(EDGE, "inset-y-[-22px] left-0 w-px bg-linear-to-b")} />
        <span aria-hidden className={cn(EDGE, "inset-y-[-22px] right-0 w-px bg-linear-to-b")} />
        <span aria-hidden className={cn(EDGE, "inset-x-[-22px] top-0 h-px bg-linear-to-r")} />
        <span aria-hidden className={cn(EDGE, "inset-x-[-22px] bottom-0 h-px bg-linear-to-r")} />
        <span aria-hidden data-slot="cyber-button-texture" className={TEXTURE} />
      </>
    );

    if (asChild && React.isValidElement(children)) {
      const child = children as React.ReactElement<{
        className?: string;
        style?: React.CSSProperties;
        children?: React.ReactNode;
        ref?: React.Ref<unknown>;
      }>;
      const childRef = child.props.ref;

      return (
        <span className="group relative inline-flex max-w-full align-middle" style={glow}>
          {frame}
          {React.cloneElement(
            child,
            {
              ...props,
              ref: ref && childRef ? mergeRefs<unknown>(ref, childRef) : (ref ?? childRef),
              className: cn(classes, child.props.className),
              style: { ...glow, ...style, ...child.props.style },
              "data-slot": "cyber-button",
            } as Partial<typeof child.props>,
            <span className="relative z-10 inline-flex min-w-0 items-center gap-2">{child.props.children}</span>
          )}
        </span>
      );
    }

    return (
      <span className="group relative inline-flex max-w-full align-middle" style={glow}>
        {frame}
        <button ref={ref} type="button" data-slot="cyber-button" className={classes} style={{ ...glow, ...style }} {...props}>
          <span className="relative z-10 inline-flex min-w-0 items-center gap-2">{children}</span>
        </button>
      </span>
    );
  }
);
CyberButton.displayName = "CyberButton";

export { CyberButton, cyberButtonVariants };

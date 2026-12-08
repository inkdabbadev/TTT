"use client";

import { useRouter } from "next/navigation";
import { useCallback, type ReactNode, type MouseEvent, type AnchorHTMLAttributes } from "react";

interface TransitionLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  href: string;
  children: ReactNode;
}

/**
 * Drop-in replacement for <a> / <Link> that wraps navigation with the
 * native View Transitions API (Chrome/Edge 111+).
 * Falls back to a standard router.push() on unsupported browsers.
 *
 * The actual CSS transition keyframes are declared in globals.css under
 * @supports (view-transition-name: none) { ::view-transition-* { ... } }
 */
export default function TransitionLink({
  href,
  children,
  className,
  onClick,
  ...rest
}: TransitionLinkProps) {
  const router = useRouter();

  const handleClick = useCallback(
    (e: MouseEvent<HTMLAnchorElement>) => {
      // Allow modifier keys (ctrl+click, middle-click) to open in new tab
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
      // Skip external links
      if (href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return;

      e.preventDefault();
      onClick?.(e);

      if (typeof document !== "undefined" && "startViewTransition" in document) {
        (document as Document & { startViewTransition: (cb: () => void) => void })
          .startViewTransition(() => { router.push(href); });
      } else {
        router.push(href);
      }
    },
    [href, onClick, router]
  );

  return (
    <a href={href} className={className} onClick={handleClick} {...rest}>
      {children}
    </a>
  );
}

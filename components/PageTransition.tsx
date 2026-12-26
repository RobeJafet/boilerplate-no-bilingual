import { ViewTransition } from "react";

/**
 * Fades the page out/in on client-side navigations using React's
 * <ViewTransition>. The animations live in app/globals.css.
 *
 * Use it as the outermost element of every page.tsx. It does not work from a
 * layout: layouts persist across navigations, so enter/exit never fire there.
 */
export default function PageTransition({
    children,
}: {
    children: React.ReactNode;
}) {
    return (
        <ViewTransition enter="page-enter" exit="page-exit" default="none">
            {children}
        </ViewTransition>
    );
}

import { ViewTransition } from "react";

// A template remounts on every navigation (a layout does not), so enter/exit
// fire for all pages in this group. The animations live in app/globals.css.
export default function Template({ children }: { children: React.ReactNode }) {
    return (
        <ViewTransition enter="page-enter" exit="page-exit" default="none">
            {children}
        </ViewTransition>
    );
}

"use client";

import Link from "next/link";

/** Renders a Sanity `link` object: resolves its URL and picks <Link> or <a>. */
export default function LinkComponent({
    href = "",
    page,
    linkType,
    children,
    inNewTab = false,
    className,
    onClickAction
}: Link) {
    if (linkType !== "page" && linkType !== "href") return null;

    let url = href;
    if (linkType === "page") {
        url = page?._type === "page" ? `/${page.slug}` : "/";
    } else if (href.startsWith("#")) {
        url = `/${href}`;
    }

    const newTabProps = inNewTab && { target: "_blank", rel: "noopener noreferrer" };

    if (!url.startsWith("/")) {
        return (
            <a href={url} className={className} onClick={onClickAction} {...newTabProps}>
                {children}
            </a>
        );
    }

    return (
        <Link
            href={url}
            className={className}
            onClick={onClickAction}
            // next/link does not scroll again when the URL already has the same
            // hash, so anchors within the current page are scrolled by hand.
            // (onNavigate is skipped for new tabs and modified clicks.)
            onNavigate={(e) => {
                const [path, id] = url.split("#");
                const target = id && document.getElementById(id);
                if (target && window.location.pathname === path) {
                    e.preventDefault();
                    target.scrollIntoView();
                }
            }}
            {...newTabProps}
        >
            {children}
        </Link>
    );
}

'use client'

import Link from "next/link";
import { usePathname } from "next/navigation";

function getPagePath(page: Link["page"]): string {
    if (page?._type === "page") return `/${page.slug}`;
    if (page?._type === "home") return "/";
    return "";
}

export default function LinkComponent({
    href,
    page,
    linkType,
    children,
    inNewTab = false,
    className = "",
    onClickAction
}: Link) {

    const pathname = usePathname();
    const linkPath = getPagePath(page);

    // next/link runs the navigation inside a React Transition, which is what
    // triggers <PageTransition />. These handlers only cover same-page clicks.
    const handleClick = (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>
    ) => {
        if (!linkPath || e.metaKey || e.ctrlKey || e.shiftKey) {
            return;
        }

        if (!inNewTab && pathname === linkPath) {
            e.preventDefault();
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
            return;
        }

        onClickAction?.(e);
    };

    const handleAnchorClick = (
        e: React.MouseEvent<HTMLAnchorElement, MouseEvent>,
        anchor: string
    ) => {
        if (e.metaKey || e.ctrlKey || e.shiftKey) {
            return;
        }

        onClickAction?.(e);

        if (!inNewTab && pathname === "/") {
            e.preventDefault();
            const id = anchor.split("#")[1];
            document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
        }
    };

    if (linkType === "href" && !href?.includes("#")) {
        return (
            <a
                href={href}
                target={inNewTab ? "_blank" : "_self"}
                rel={inNewTab ? "noopener noreferrer" : undefined}
                className={`${className}`}
            >
                {children}
            </a>
        ); 
    } else if (linkType === "href" && href?.includes("#")) {
        const anchor = `/#${href.split("#")[1]}`;
        return (
            <Link
                href={anchor}
                className={`${className}`}
                onClick={(e) => handleAnchorClick(e, anchor)}
                target={inNewTab ? "_blank" : "_self"}
                rel={inNewTab ? "noopener noreferrer" : undefined}
            >
                {children}
            </Link>
        );
    } else if (linkType === "page") {
        return (
            <Link
                href={{
                    pathname: linkPath
                }}
                className={`${className}`}
                onClick={handleClick}
                target={inNewTab ? "_blank" : "_self"}
                rel={inNewTab ? "noopener noreferrer" : undefined}
            >
                {children}
            </Link>
        );
    }

    return null;
}


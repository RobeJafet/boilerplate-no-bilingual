import Sections from "@/components/Sections";
import { PageTransitionLoader } from "@/components/PageTransitionLoader";
import { generatePageMetadata } from "@/lib/generateMetadata";

export async function generateMetadata() {
    return generatePageMetadata({
        metadata: {
            metaTitle: "Home",
            metaDescription: "Home",
            noIndex: true,
        },
        slug: "home",
        title: "Home",
    });
}

export default async function Home() {
    return(
        <main>
            <PageTransitionLoader />
            <p>Hello World</p>
        </main>
    );
}
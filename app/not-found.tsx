import Link from "next/link";
import Navbar from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Page Not Found",
};

export default function NotFound() {
    return (
        <Navbar>
            <section className="container mx-auto px-4 py-24 flex flex-col items-center text-center gap-6">
                <p className="text-6xl font-bold text-primary-dark">404</p>
                <h1 className="text-3xl font-semibold md:text-4xl">
                    We couldn&apos;t find that page
                </h1>
                <p className="text-muted-foreground max-w-lg">
                    The page you were looking for may have been moved or no longer exists.
                </p>
                <div className="flex flex-wrap justify-center gap-4 mt-2">
                    <Link href="/home">
                        <Button className="bg-primary text-primary-foreground cursor-pointer">
                            Back to Home
                        </Button>
                    </Link>
                    <Link href="/contact">
                        <Button variant="outline" className="cursor-pointer">
                            Contact Us
                        </Button>
                    </Link>
                </div>
            </section>
            <Footer />
        </Navbar>
    );
}

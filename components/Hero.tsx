import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative w-full h-[600px] bg-gray-900 text-white overflow-hidden">
            {/* Background Image Placeholder */}
            <div className="absolute inset-0 bg-gradient-to-r from-black/80 to-transparent z-10"></div>
            <div
                className="absolute inset-0 bg-cover bg-center z-0"
                style={{ backgroundImage: 'url("https://placehold.co/1920x800/1a1a1a/FFF?text=Porima+Filament+Production")' }}
            >
                {/* Actual image would go here */}
            </div>

            <div className="relative z-20 container mx-auto px-4 md:px-6 h-full flex flex-col justify-center">
                <div className="max-w-2xl space-y-6">
                    <h1 className="text-4xl md:text-6xl font-bold tracking-tighter">
                        Advanced <span className="text-primary">3D Printing</span> Materials
                    </h1>
                    <p className="text-lg md:text-xl text-gray-300">
                        Engineered for precision, strength, and reliability. Explore our wide range of filaments and resins for professional applications.
                    </p>
                    <div className="flex flex-col sm:flex-row gap-4 pt-4">
                        <Link
                            href="#"
                            className="inline-flex h-12 items-center justify-center rounded-md bg-primary px-8 text-sm font-medium text-primary-foreground shadow transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            Shop Filaments
                            <ArrowRight className="ml-2 h-4 w-4" />
                        </Link>
                        <Link
                            href="#"
                            className="inline-flex h-12 items-center justify-center rounded-md border border-input bg-background/10 backdrop-blur-sm px-8 text-sm font-medium shadow-sm transition-colors hover:bg-background/20 hover:text-accent-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring"
                        >
                            Learn More
                        </Link>
                    </div>
                </div>
            </div>
        </section>
    );
}

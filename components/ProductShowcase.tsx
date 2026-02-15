import Link from "next/link";
import { Star, ShoppingCart } from "lucide-react";

export default function ProductShowcase() {
    const products = [
        {
            id: 1,
            name: "PLA Filament - White",
            price: "$24.90",
            rating: 5,
            image: "https://placehold.co/400x400/eeeeee/333?text=PLA+White",
            category: "Filament",
        },
        {
            id: 2,
            name: "PETG Filament - Black",
            price: "$26.90",
            rating: 4,
            image: "https://placehold.co/400x400/111111/fff?text=PETG+Black",
            category: "Filament",
        },
        {
            id: 3,
            name: "TPU Flex - Red",
            price: "$32.50",
            rating: 5,
            image: "https://placehold.co/400x400/cc0000/fff?text=TPU+Red",
            category: "Filament",
        },
        {
            id: 4,
            name: "ABS Pro - Grey",
            price: "$22.00",
            rating: 4,
            image: "https://placehold.co/400x400/888888/fff?text=ABS+Grey",
            category: "Filament",
        },
    ];

    return (
        <section className="py-16">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex flex-col md:flex-row justify-between items-center mb-8">
                    <div>
                        <h2 className="text-3xl font-bold tracking-tighter">Featured Products</h2>
                        <p className="text-muted-foreground mt-2">Top picks from our diverse catalog.</p>
                    </div>
                    <Link href="#" className="mt-4 md:mt-0 text-primary font-medium hover:underline">
                        View All Products &rarr;
                    </Link>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                    {products.map((product) => (
                        <div key={product.id} className="group relative bg-background rounded-lg border overflow-hidden hover:shadow-lg transition-shadow">
                            <div className="aspect-square relative bg-muted">
                                {/* Product Image */}
                                <img
                                    src={product.image}
                                    alt={product.name}
                                    className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                                />
                                <span className="absolute top-2 left-2 bg-primary text-primary-foreground text-xs font-bold px-2 py-1 rounded">
                                    New
                                </span>
                            </div>

                            <div className="p-4">
                                <div className="text-xs text-muted-foreground mb-1">{product.category}</div>
                                <h3 className="font-semibold text-lg mb-2 truncate group-hover:text-primary transition-colors">
                                    <Link href="#">{product.name}</Link>
                                </h3>

                                <div className="flex items-center mb-3">
                                    {[...Array(5)].map((_, i) => (
                                        <Star
                                            key={i}
                                            className={`h-4 w-4 ${i < product.rating ? "text-accent fill-accent" : "text-gray-300"}`}
                                        />
                                    ))}
                                    <span className="text-xs text-muted-foreground ml-2">(12)</span>
                                </div>

                                <div className="flex items-center justify-between mt-auto">
                                    <span className="text-xl font-bold text-foreground">{product.price}</span>
                                    <button className="h-9 w-9 flex items-center justify-center rounded-full bg-primary/10 text-primary hover:bg-primary hover:text-primary-foreground transition-colors">
                                        <ShoppingCart className="h-4 w-4" />
                                        <span className="sr-only">Add to Cart</span>
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

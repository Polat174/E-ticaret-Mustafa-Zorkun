import { ShieldCheck, Truck, Headphones, Zap } from "lucide-react";

export default function FeatureSection() {
    const features = [
        {
            icon: <ShieldCheck className="h-10 w-10 text-primary" />,
            title: "High Quality Materials",
            description: "Consistent diameter and color for perfect prints every time.",
        },
        {
            icon: <Truck className="h-10 w-10 text-primary" />,
            title: "Fast Shipping",
            description: "Same-day shipping on orders placed before 2 PM.",
        },
        {
            icon: <Headphones className="h-10 w-10 text-primary" />,
            title: "Expert Support",
            description: "Our technical team is ready to help with your printing settings.",
        },
        {
            icon: <Zap className="h-10 w-10 text-primary" />,
            title: "Wide Compatibility",
            description: "Compatible with all major FDM 3D printers in the market.",
        },
    ];

    return (
        <section className="py-16 bg-muted/30">
            <div className="container mx-auto px-4 md:px-6">
                <div className="text-center mb-12">
                    <h2 className="text-3xl font-bold tracking-tighter mb-4">Why Choose Porima3d?</h2>
                    <p className="text-muted-foreground max-w-2xl mx-auto">
                        We are dedicated to providing the best 3D printing experience with our premium products.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {features.map((feature, index) => (
                        <div key={index} className="flex flex-col items-center text-center p-6 bg-background rounded-lg shadow-sm border hover:shadow-md transition-shadow">
                            <div className="mb-4 p-3 bg-primary/10 rounded-full">
                                {feature.icon}
                            </div>
                            <h3 className="text-lg font-bold mb-2">{feature.title}</h3>
                            <p className="text-sm text-muted-foreground">{feature.description}</p>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}

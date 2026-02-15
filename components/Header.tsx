import Link from "next/link";
import { Search, User, ShoppingCart, Menu, X, ChevronDown } from "lucide-react";

export default function Header() {
    return (
        <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
            <div className="container mx-auto px-4 md:px-6">
                <div className="flex h-16 items-center justify-between">
                    {/* Logo */}
                    <Link href="/" className="flex items-center space-x-2">
                        <span className="text-2xl font-bold tracking-tighter text-primary">
                            PORIMA<span className="text-foreground">3D</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <nav className="hidden md:flex items-center gap-6 text-sm font-medium">
                        <Link href="#" className="transition-colors hover:text-primary">
                            Filament
                        </Link>
                        <Link href="#" className="transition-colors hover:text-primary">
                            3D Printers
                        </Link>
                        <Link href="#" className="transition-colors hover:text-primary">
                            Resin
                        </Link>
                        <Link href="#" className="transition-colors hover:text-primary">
                            3D Scanners
                        </Link>
                        <Link href="#" className="transition-colors hover:text-primary">
                            Spare Parts
                        </Link>
                    </nav>

                    {/* Actions */}
                    <div className="flex items-center gap-4">
                        <button className="p-2 hover:bg-muted rounded-full transition-colors">
                            <Search className="h-5 w-5" />
                            <span className="sr-only">Search</span>
                        </button>
                        <button className="p-2 hover:bg-muted rounded-full transition-colors hidden sm:flex">
                            <User className="h-5 w-5" />
                            <span className="sr-only">Account</span>
                        </button>
                        <button className="p-2 hover:bg-muted rounded-full transition-colors relative">
                            <ShoppingCart className="h-5 w-5" />
                            <span className="absolute -top-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full bg-primary text-[10px] text-primary-foreground">
                                0
                            </span>
                            <span className="sr-only">Cart</span>
                        </button>
                        <button className="md:hidden p-2 hover:bg-muted rounded-full transition-colors">
                            <Menu className="h-5 w-5" />
                            <span className="sr-only">Menu</span>
                        </button>
                    </div>
                </div>
            </div>

            {/* Mobile Menu (Hidden by default, could be added with state) */}
        </header>
    );
}

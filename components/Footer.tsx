import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Youtube, Send } from "lucide-react";

export default function Footer() {
    return (
        <footer className="w-full bg-secondary text-secondary-foreground pt-12 pb-6">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
                    {/* Brand & Newsletter */}
                    <div className="col-span-1 md:col-span-1">
                        <h3 className="text-xl font-bold mb-4">PORIMA3D</h3>
                        <p className="text-sm text-gray-400 mb-4">
                            Advanced material solutions for the 3D printing industry.
                        </p>
                        <div className="flex w-full items-center space-x-2">
                            <input
                                type="email"
                                placeholder="Enter your email"
                                className="flex h-10 w-full rounded-md border border-gray-700 bg-background/10 px-3 py-2 text-sm placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent text-white"
                            />
                            <button className="inline-flex items-center justify-center h-10 w-10 rounded-md bg-primary text-primary-foreground hover:bg-primary/90">
                                <Send className="h-4 w-4" />
                            </button>
                        </div>
                    </div>

                    {/* Links 1 */}
                    <div>
                        <h4 className="font-semibold mb-4">Products</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Filaments</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Resins</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">3D Printers</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Accessories</Link></li>
                        </ul>
                    </div>

                    {/* Links 2 */}
                    <div>
                        <h4 className="font-semibold mb-4">Support</h4>
                        <ul className="space-y-2 text-sm text-gray-400">
                            <li><Link href="#" className="hover:text-primary transition-colors">Contact Us</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">FAQs</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Shipping & Returns</Link></li>
                            <li><Link href="#" className="hover:text-primary transition-colors">Privacy Policy</Link></li>
                        </ul>
                    </div>

                    {/* Socials */}
                    <div>
                        <h4 className="font-semibold mb-4">Connect</h4>
                        <div className="flex space-x-4">
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Twitter className="h-5 w-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Facebook className="h-5 w-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Instagram className="h-5 w-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Youtube className="h-5 w-5" /></Link>
                            <Link href="#" className="text-gray-400 hover:text-primary transition-colors"><Linkedin className="h-5 w-5" /></Link>
                        </div>
                    </div>
                </div>

                <div className="border-t border-gray-800 pt-6 mt-6 text-center text-xs text-gray-500">
                    <p>&copy; {new Date().getFullYear()} Porima3d Clone. All rights reserved.</p>
                </div>
            </div>
        </footer>
    );
}

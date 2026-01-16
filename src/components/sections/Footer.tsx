"use client";

import { Instagram, Mail, Phone } from "lucide-react";

export default function Footer() {
    return (
        <footer id="contact" className="bg-black text-white py-20 border-t border-brand-charcoal relative overflow-hidden">
            <div className="container mx-auto px-6 grid md:grid-cols-2 gap-10 relative z-10">
                <div>
                    <h2 className="font-ritual text-5xl text-brand-red mb-4">THANDAVA '26</h2>
                    <p className="font-sans text-gray-500 uppercase tracking-widest mb-8">
                        Witness the Divine. Feel the Thandava.
                    </p>

                    <div className="flex space-x-6">
                        <a href="#" className="hover:text-brand-gold transition-colors"><Instagram size={24} /></a>
                        <a href="#" className="hover:text-brand-gold transition-colors"><Mail size={24} /></a>
                        <a href="#" className="hover:text-brand-gold transition-colors"><Phone size={24} /></a>
                    </div>
                </div>

                <div className="flex flex-col justify-end text-right">
                    <h3 className="text-xl font-bold mb-2">Contact Us</h3>
                    <p className="text-gray-400">mbccet@thandava.com</p>
                    <p className="text-gray-400">+91 987 654 3210</p>

                    <p className="mt-8 text-xs text-brand-charcoal">
                        © 2026 Thandava | Made with Rituals and Code
                    </p>
                </div>
            </div>

            {/* Background Glow */}
            <div className="absolute bottom-0 left-0 w-full h-1/2 bg-gradient-to-t from-brand-red/10 to-transparent"></div>
        </footer>
    );
}

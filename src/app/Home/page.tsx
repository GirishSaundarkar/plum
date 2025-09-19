"use client";

import Image from "next/image";
import { Button } from "@/components/ui/button";
import { CheckCircle, Clock, Shield, Star } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";
import SideNav from "@/components/ui/side-nav";

export default function HomePage() {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <header className="bg-card border-b border-border p-4 flex items-center justify-between shadow-sm">
                <SideNav />
                <h1 className="text-xl font-bold text-foreground">ProPlumb</h1>
                <Button className="bg-primary text-primary-foreground hover:bg-primary/90">
                    Contact Us
                </Button>
            </header>

            <main className="flex-1 pb-16">
                <section className="grid md:grid-cols-2 gap-8 p-8 md:p-16 items-center">
                    <div>
                        <h2 className="text-4xl font-extrabold mb-4 leading-tight text-foreground">
                            Your Trusted Local <br />
                            <span className="text-primary">Plumbing Experts</span>
                        </h2>
                        <p className="text-lg text-muted-foreground mb-6">
                            Available 24/7 for emergency repairs, installations, and maintenance.
                            Licensed, insured, and committed to excellence.
                        </p>

                        <ul className="space-y-3 mb-6">
                            <li className="flex items-center gap-2 text-foreground">
                                <CheckCircle className="w-5 h-5 text-primary" /> Licensed & Insured
                            </li>
                            <li className="flex items-center gap-2 text-foreground">
                                <Clock className="w-5 h-5 text-primary" /> 24/7 Emergency Service
                            </li>
                            <li className="flex items-center gap-2 text-foreground">
                                <Shield className="w-5 h-5 text-primary" /> 100% Satisfaction Guarantee
                            </li>
                            <li className="flex items-center gap-2 text-foreground">
                                <Star className="w-5 h-5 text-primary" /> 5-Star Rated Service
                            </li>
                        </ul>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button className="bg-primary text-primary-foreground px-6 py-3 text-lg">
                                Get Free Estimate
                            </Button>
                        </div>
                    </div>

                    <div className="relative w-full h-[400px] md:h-[500px]">
                        <Image
                            src="/image.png"
                            alt="Plumber working"
                            fill
                            className="object-cover rounded-2xl shadow-md"
                            priority
                        />
                    </div>
                </section>
            </main>

            <section className="px-8 md:px-16 py-12 bg-muted/40">
                <div className="max-w-3xl mx-auto text-center space-y-4">
                    <h3 className="text-2xl font-bold text-foreground">Why Choose ProPlumb?</h3>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        At <span className="font-semibold text-primary">ProPlumb</span>, we pride
                        ourselves on being more than just plumbers — we’re your neighbors, ready
                        to serve with integrity and skill. From fixing leaks to full bathroom
                        installations, our licensed professionals ensure top-quality service
                        every time.
                    </p>
                    <p className="text-lg text-muted-foreground leading-relaxed">
                        With round-the-clock availability, transparent pricing, and a 100%
                        satisfaction guarantee, you can count on us for reliable plumbing
                        solutions whenever you need them most.
                    </p>
                </div>
            </section>

            <footer className="bg-card border-t border-border p-4 text-center text-sm text-muted-foreground">
                © 2025 ProPlumb. All rights reserved.
            </footer>

            <BottomNav />
        </div>
    );
}

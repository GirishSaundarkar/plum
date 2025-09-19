"use client";

import { useRouter, usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Home, User, Calendar, Settings } from "lucide-react";

const navItems = [
    { name: "Home", icon: Home, href: "/Home" },
    { name: "Profile", icon: User, href: "/Profile" },
    { name: "Bookings", icon: Calendar, href: "/bookings" },
    { name: "Settings", icon: Settings, href: "/settings" },
];

export function BottomNav() {
    const router = useRouter();
    const pathname = usePathname();

    return (
        <div className="fixed bottom-0 left-0 right-0 bg-card shadow-inner p-2 flex justify-around border-t border-border">
            {navItems.map((item) => {
                const Icon = item.icon;
                const isActive = pathname === item.href;

                return (
                    <Button
                        key={item.name}
                        variant="ghost"
                        size="icon"
                        className={`flex flex-col ${isActive ? "text-primary" : "text-muted-foreground"
                            } hover:text-primary`}
                        onClick={() => router.push(item.href)}
                    >
                        <Icon className="w-6 h-6" />
                        <span className="text-xs">{item.name}</span>
                    </Button>
                );
            })}
        </div>
    );
}

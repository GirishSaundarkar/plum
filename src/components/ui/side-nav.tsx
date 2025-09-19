"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetHeader,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { Home, User, Settings, Wrench, Plug, Menu } from "lucide-react";

export default function SideNav() {
    const router = useRouter();
    const [open, setOpen] = useState(false);

    const navItems = [
        { label: "Home", icon: Home, path: "/Home" },
        { label: "Plumbers", icon: Wrench, path: "/Plumbers" },
        { label: "Electricians", icon: Plug, path: "/electricians" },
        { label: "Profile", icon: User, path: "/Profile" },
        { label: "Settings", icon: Settings, path: "/settings" },
    ];

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            {/* Menu Button */}
            <SheetTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    className="p-2 text-foreground hover:text-primary"
                >
                    <Menu className="w-6 h-6" />
                </Button>
            </SheetTrigger>

            {/* Sidebar */}
            <SheetContent side="left" className="w-64 bg-background border-r p-4">
                <SheetHeader>
                    <SheetTitle className="text-lg font-bold">Navigation</SheetTitle>
                </SheetHeader>

                <div className="mt-6 space-y-2">
                    {navItems.map(({ label, icon: Icon, path }) => (
                        <Button
                            key={label}
                            variant="ghost"
                            className="w-full justify-start gap-3 text-foreground hover:text-primary"
                            onClick={() => {
                                router.push(path);
                                setOpen(false); // close sidebar after navigation
                            }}
                        >
                            <Icon className="w-5 h-5" />
                            {label}
                        </Button>
                    ))}
                </div>
            </SheetContent>
        </Sheet>
    );
}

"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Input } from "@/components/ui/input";
import { Heart, Bell, Wrench, Menu } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";

export default function Page() {
    const [activePage, setActivePage] = useState("home");
    const [sidebarOpen, setSidebarOpen] = useState(false);

    return (
        <div className="flex min-h-screen bg-background text-foreground">
            <div
                className={`fixed top-0 left-0 h-full w-64 bg-sidebar shadow-lg transform transition-transform duration-300 z-40
          ${sidebarOpen ? "translate-x-0" : "-translate-x-full"}`}
            >
                <div className="p-4 border-b border-sidebar-foreground font-bold text-lg">Menu</div>
                <div className="p-4 space-y-3">
                    <Button variant="ghost" className="w-full justify-start" onClick={() => setActivePage("home")}>Home</Button>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => setActivePage("profile")}>Profile</Button>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => setActivePage("bookings")}>Bookings</Button>
                    <Button variant="ghost" className="w-full justify-start" onClick={() => setActivePage("settings")}>Settings</Button>
                </div>
            </div>

            {sidebarOpen && (
                <div
                    className="fixed inset-0 bg-black bg-opacity-40 z-30"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <div className="flex-1 p-4 pb-20 space-y-4">
                <div className="flex items-center justify-between">
                    <div className="flex items-center space-x-3">
                        <Button variant="ghost" size="icon" onClick={() => setSidebarOpen(true)}>
                            <Menu className="w-6 h-6 text-foreground" />
                        </Button>
                        <h1 className="text-xl font-bold capitalize">{activePage}</h1>
                    </div>
                    <div className="flex items-center space-x-3">
                        <Heart className="w-6 h-6 text-foreground" />
                        <Bell className="w-6 h-6 text-foreground" />
                    </div>
                </div>

                {activePage === "home" && (
                    <>
                        <div className="flex space-x-2">
                            <Input placeholder="Search" className="flex-1 rounded-full border-input bg-card text-foreground" />
                        </div>

                        <Tabs defaultValue="all" className="w-full">
                            <TabsList className="grid w-full grid-cols-2 rounded-full bg-muted p-1">
                                <TabsTrigger value="all" className="rounded-full data-[state=active]:bg-card data-[state=active]:shadow">
                                    All
                                </TabsTrigger>
                                <TabsTrigger value="plumbers" className="rounded-full data-[state=active]:bg-card data-[state=active]:shadow">
                                    Plumbers
                                </TabsTrigger>
                            </TabsList>
                        </Tabs>

                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.3 }}
                            className="space-y-4"
                        >
                            {[{
                                name: "Mr. Atul Kesarkar",
                                service: "Pipe Leakage Repair",
                                availability: "No Slots Available for the next 1 month"
                            }, {
                                name: "Ms. Shilpa Chaudhari",
                                service: "Bathroom Fitting",
                                availability: "Next Available: 19 Sep 2025, 07:00 PM"
                            }].map((item, index) => (
                                <Card key={index} className="p-4 shadow-md rounded-2xl border border-border bg-card">
                                    <CardContent className="flex items-center space-x-4 p-0">
                                        <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                                            <Wrench className="w-8 h-8 text-foreground" />
                                        </div>
                                        <div className="flex-1">
                                            <h2 className="font-semibold text-foreground">{item.name}</h2>
                                            <p className="text-sm text-foreground">{item.service}</p>
                                            <p className="text-xs text-foreground">{item.availability}</p>
                                        </div>
                                        <Button className="rounded-full px-4 py-2 text-sm">Book Now</Button>
                                    </CardContent>
                                </Card>
                            ))}
                        </motion.div>
                    </>
                )}

                {/* Profile Page */}
                {activePage === "profile" && (
                    <div className="space-y-4">
                        <Card className="p-4 rounded-2xl border border-border bg-card">
                            <CardContent>
                                <h2 className="font-semibold text-foreground mb-2">Your Profile</h2>
                                <p className="text-sm text-foreground">Name: John Doe</p>
                                <p className="text-sm text-foreground">Email: john@example.com</p>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {activePage === "bookings" && (
                    <div className="space-y-4">
                        <Card className="p-4 rounded-2xl border border-border bg-card">
                            <CardContent>
                                <h2 className="font-semibold text-foreground mb-2">Your Bookings</h2>
                                <p className="text-sm text-foreground">No bookings available</p>
                            </CardContent>
                        </Card>
                    </div>
                )}

                {activePage === "settings" && (
                    <div className="space-y-4">
                        <Card className="p-4 rounded-2xl border border-border bg-card">
                            <CardContent>
                                <h2 className="font-semibold text-foreground mb-2">Settings</h2>
                                <p className="text-sm text-foreground">Notification Preferences</p>
                            </CardContent>
                        </Card>
                    </div>
                )}
            </div>

            <BottomNav />
        </div>
    );
}

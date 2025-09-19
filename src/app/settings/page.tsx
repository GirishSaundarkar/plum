"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { ArrowLeft } from "lucide-react";
import { useRouter } from "next/navigation";

export default function SettingsPage() {
    const [darkMode, setDarkMode] = useState(false);
    const [emailNotifications, setEmailNotifications] = useState(true);
    const [pushNotifications, setPushNotifications] = useState(false);
    const router = useRouter();

    const toggleTheme = () => {
        setDarkMode(!darkMode);
        if (!darkMode) {
            document.documentElement.classList.add("dark");
        } else {
            document.documentElement.classList.remove("dark");
        }
    };

    const handleSave = () => {
        alert("Settings saved!");
    };

    return (
        <div className="p-4 space-y-6 bg-background min-h-screen">
            {/* Header with Back and Title */}
            <div className="flex items-center justify-between mb-4">
                <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => router.back()}
                    className="p-2"
                >
                    <ArrowLeft className="w-6 h-6 text-foreground" />
                </Button>
                <h1 className="text-xl font-bold text-foreground ml-auto">Settings</h1>
            </div>

            {/* Notifications */}
            <Card className="rounded-2xl border border-gray-200 shadow-md">
                <CardContent className="space-y-3 p-4">
                    <h2 className="font-semibold text-foreground">Notifications</h2>
                    <div className="flex items-center justify-between">
                        <span className="text-foreground">Email Notifications</span>
                        <Switch checked={emailNotifications} onCheckedChange={setEmailNotifications} />
                    </div>
                    <div className="flex items-center justify-between">
                        <span className="text-foreground">Push Notifications</span>
                        <Switch checked={pushNotifications} onCheckedChange={setPushNotifications} />
                    </div>
                </CardContent>
            </Card>

            {/* Account */}
            <Card className="rounded-2xl border border-gray-200 shadow-md">
                <CardContent className="space-y-3 p-4">
                    <h2 className="font-semibold text-foreground">Account</h2>
                    <Button className="w-full rounded-full px-4 py-2 text-sm">Change Password</Button>
                    <Button className="w-full rounded-full px-4 py-2 text-sm">Manage Email</Button>
                    <Button className="w-full rounded-full px-4 py-2 text-sm">Manage Phone</Button>
                </CardContent>
            </Card>

            <Card className="rounded-2xl border border-gray-200 shadow-md">
                <CardContent className="space-y-3 p-4">
                    <h2 className="font-semibold text-foreground">App Preferences</h2>
                    <Button
                        onClick={toggleTheme}
                        className="w-full rounded-full px-4 py-2 text-sm"
                    >
                        Theme: {darkMode ? "Dark" : "Light"}
                    </Button>
                    <Button className="w-full rounded-full px-4 py-2 text-sm">Language</Button>
                </CardContent>
            </Card>

            {/* Save Settings */}
            <Button
                onClick={handleSave}
                className="w-full rounded-full py-3 text-sm bg-blue-600 text-white hover:bg-blue-700"
            >
                Save Settings
            </Button>
        </div>
    );
}

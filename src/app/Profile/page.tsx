"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { User, Mail, Phone, Edit2, MapPin } from "lucide-react";
import { useState } from "react";
import { BottomNav } from "@/components/BottomNav";

export default function UserProfilePage() {
    const [name, setName] = useState("John Doe");
    const [email, setEmail] = useState("john@example.com");
    const [phone, setPhone] = useState("+91 9876543210");
    const [address, setAddress] = useState("123, MG Road, Pune");

    const handleSave = () => {
        alert("Profile Updated!");
    };

    return (
        <div className="p-4 space-y-4">
            {/* Profile Card */}
            <Card className="p-6 rounded-2xl border border-gray-200 shadow-md">
                <CardContent className="space-y-4">
                    {/* Avatar */}
                    <div className="flex items-center space-x-4">
                        <div className="w-20 h-20 rounded-full bg-gray-200 flex items-center justify-center">
                            <User className="w-10 h-10 text-foreground" />
                        </div>
                        <div>
                            <h2 className="text-xl font-semibold text-foreground">{name}</h2>
                            <p className="text-sm text-foreground">User Account</p>
                        </div>
                    </div>

                    {/* Editable Info Fields */}
                    <div className="space-y-3">
                        <div className="flex items-center space-x-3">
                            <User className="w-5 h-5 text-foreground" />
                            <Input
                                value={name}
                                onChange={(e) => setName(e.target.value)}
                                placeholder="Full Name"
                                className="flex-1"
                            />
                        </div>
                        <div className="flex items-center space-x-3">
                            <Mail className="w-5 h-5 text-foreground" />
                            <Input
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="Email"
                                className="flex-1"
                            />
                        </div>
                        <div className="flex items-center space-x-3">
                            <Phone className="w-5 h-5 text-foreground" />
                            <Input
                                value={phone}
                                onChange={(e) => setPhone(e.target.value)}
                                placeholder="Phone Number"
                                className="flex-1"
                            />
                        </div>
                        <div className="flex items-center space-x-3">
                            <MapPin className="w-5 h-5 text-foreground" />
                            <Input
                                value={address}
                                onChange={(e) => setAddress(e.target.value)}
                                placeholder="Address"
                                className="flex-1"
                            />
                        </div>
                    </div>

                    <Button
                        onClick={handleSave}
                        className="w-full rounded-full flex items-center justify-center gap-2"
                    >
                        <Edit2 className="w-4 h-4" /> Save Profile
                    </Button>
                </CardContent>
            </Card>
            <BottomNav />
        </div>
    );
}

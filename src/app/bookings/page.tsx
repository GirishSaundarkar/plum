"use client";

import { useState } from "react";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Calendar as CalendarIcon, Wrench, MapPin } from "lucide-react";
import { BottomNav } from "@/components/BottomNav";

export default function BookAppointmentPage() {
    const plumber = {
        name: "Mr. Atul Kesarkar",
        service: "Pipe Leakage Repair",
        locations: ["MG Road, Pune", "Kothrud, Pune", "Baner, Pune"],
    };

    const [selectedLocation, setSelectedLocation] = useState(plumber.locations[0]);
    const [selectedDate, setSelectedDate] = useState("");

    const handleBookNow = () => {
        if (!selectedDate) {
            alert("Please select a date!");
            return;
        }
        alert(`Appointment booked with ${plumber.name} at ${selectedLocation} on ${selectedDate}`);
    };

    return (
        <div className="p-4 space-y-6 bg-background text-foreground min-h-screen">
            <h1 className="text-xl font-bold">Book Appointment</h1>

            {/* Plumber Card */}
            <Card className="p-4 rounded-2xl border border-border shadow-md bg-card">
                <CardContent className="flex items-center space-x-4">
                    <div className="w-16 h-16 rounded-full bg-muted flex items-center justify-center">
                        <Wrench className="w-8 h-8 text-foreground" />
                    </div>
                    <div className="flex-1">
                        <h2 className="font-semibold">{plumber.name}</h2>
                        <p className="text-sm text-muted-foreground">{plumber.service}</p>
                    </div>
                </CardContent>
            </Card>

            {/* Location Dropdown */}
            <div>
                <label className="text-sm font-medium mb-1 block flex items-center gap-2 text-foreground">
                    <MapPin className="w-4 h-4" /> Select Location
                </label>
                <Select value={selectedLocation} onValueChange={setSelectedLocation}>
                    <SelectTrigger className="w-full">
                        <SelectValue placeholder="Select a location" />
                    </SelectTrigger>
                    <SelectContent>
                        {plumber.locations.map((loc, index) => (
                            <SelectItem key={index} value={loc}>
                                {loc}
                            </SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>

            {/* Date Picker */}
            <div>
                <label className="text-sm font-medium mb-1 block flex items-center gap-2 text-foreground">
                    <CalendarIcon className="w-4 h-4" /> Select Date
                </label>
                <Input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full rounded-md border-border bg-input text-foreground"
                />
            </div>

            <Button className="w-full rounded-full py-3 text-sm bg-primary text-primary-foreground hover:bg-primary/90">
                Book Now
            </Button>

            <BottomNav />
        </div>
    );
}

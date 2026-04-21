"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";

const weekDays = [
    "MONDAY",
    "TUESDAY",
    "WEDNESDAY",
    "THURSDAY",
    "FRIDAY",
    "SATURDAY",
    "SUNDAY",
];

interface Availability {
    day: string;
    isActive: boolean;
    startTime: string;
    endTime: string;
}

export default function BookingSetupPage() {
    const [service, setService] = useState("");
    const [price, setPrice] = useState("");
    const [duration, setDuration] = useState("");
    const [location, setLocation] = useState("");
    const [description, setDescription] = useState("");

    const [availability, setAvailability] = useState<Availability[]>(
        weekDays.map((day) => ({
            day,
            isActive: day !== "SUNDAY",
            startTime: "09:00",
            endTime: "18:00",
        }))
    );

    const updateAvailability = (
        day: string,
        key: keyof Availability,
        value: any
    ) => {
        setAvailability((prev) =>
            prev.map((a) =>
                a.day === day ? { ...a, [key]: value } : a
            )
        );
    };

    const handleSave = async () => {
        const slug = service.toLowerCase().replace(/\s+/g, "-");

        const formattedAvailability = availability.map((a) => ({
            day: a.day,
            isActive: a.isActive,
            startTime: a.startTime,
            endTime: a.endTime,
        }));

        const payload = {
            service,
            price: Number(price),
            duration: Number(duration),
            location,
            description,
            slug,
            availability: formattedAvailability,
        };

        console.log("Booking Setup:", payload);

        // TODO: API call
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Setup Bookings</CardTitle>
                <CardDescription>
                    Define your services and availability
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* SERVICE INFO */}
                <div className="space-y-4">
                    <div>
                        <Label>Service Name</Label>
                        <Input
                            placeholder="Dental Checkup"
                            value={service}
                            onChange={(e) =>
                                setService(e.target.value)
                            }
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label>Price</Label>
                            <Input
                                type="number"
                                placeholder="500"
                                value={price}
                                onChange={(e) =>
                                    setPrice(e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <Label>Duration (minutes)</Label>
                            <Input
                                type="number"
                                placeholder="30"
                                value={duration}
                                onChange={(e) =>
                                    setDuration(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <div>
                        <Label>Location</Label>
                        <Input
                            placeholder="Clinic Address"
                            value={location}
                            onChange={(e) =>
                                setLocation(e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <Label>Description</Label>
                        <Textarea
                            placeholder="Describe your service..."
                            value={description}
                            onChange={(e) =>
                                setDescription(e.target.value)
                            }
                        />
                    </div>
                </div>

                {/* AVAILABILITY */}
                <div>
                    <h3 className="font-semibold mb-3">
                        Weekly Availability
                    </h3>

                    <div className="space-y-3">
                        {availability.map((day) => (
                            <div
                                key={day.day}
                                className="flex items-center justify-between border rounded-lg p-3"
                            >
                                <div className="w-28 font-medium">
                                    {day.day}
                                </div>

                                <div className="flex items-center gap-3">
                                    <Switch
                                        checked={day.isActive}
                                        onCheckedChange={(val) =>
                                            updateAvailability(
                                                day.day,
                                                "isActive",
                                                val
                                            )
                                        }
                                    />

                                    <Input
                                        type="time"
                                        value={day.startTime}
                                        disabled={!day.isActive}
                                        onChange={(e) =>
                                            updateAvailability(
                                                day.day,
                                                "startTime",
                                                e.target.value
                                            )
                                        }
                                        className="w-28"
                                    />

                                    <span>-</span>

                                    <Input
                                        type="time"
                                        value={day.endTime}
                                        disabled={!day.isActive}
                                        onChange={(e) =>
                                            updateAvailability(
                                                day.day,
                                                "endTime",
                                                e.target.value
                                            )
                                        }
                                        className="w-28"
                                    />
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* SUBMIT */}
                <Button onClick={handleSave} className="w-full">
                    Save & Continue
                </Button>
            </CardContent>
        </Card>
    );
}
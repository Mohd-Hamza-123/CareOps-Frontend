"use client";

import { useState } from "react";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useParams, useRouter } from "next/navigation";

enum WeekDay {
    MONDAY = "MONDAY",
    TUESDAY = "TUESDAY",
    WEDNESDAY = "WEDNESDAY",
    THURSDAY = "THURSDAY",
    FRIDAY = "FRIDAY",
    SATURDAY = "SATURDAY",
    SUNDAY = "SUNDAY",
}

type Availability = {
    day: WeekDay;
    startTime: string;
    endTime: string;
    isActive: boolean;
};

export default function ServiceForm() {

    const router = useRouter()
    const params = useParams()
    const { id: workspaceId } = params
    const [price, setPrice] = useState("");
    const [open, setOpen] = useState(false);
    const [duration, setDuration] = useState("");
    const [location, setLocation] = useState("");
    const [serviceName, setServiceName] = useState("");
    const [description, setDescription] = useState("");
    const [availabilityList, setAvailabilityList] = useState<Availability[]>([]);


    // dialog state
    const [endTime, setEndTime] = useState("");
    const [startTime, setStartTime] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [day, setDay] = useState<WeekDay | "">("");

    const addAvailability = () => {
        if (!day || !startTime || !endTime) return;

        // prevent duplicate day
        const exists = availabilityList.find((a) => a.day === day);
        if (exists) {
            alert("Day already added");
            return;
        }

        const newAvailability: Availability = {
            day,
            startTime,
            endTime,
            isActive,
        };

        setAvailabilityList((prev) => [...prev, newAvailability]);

        // reset dialog
        setDay("");
        setStartTime("");
        setEndTime("");
        setIsActive(true);
        setOpen(false);
    };

    const removeAvailability = (day: WeekDay) => {
        setAvailabilityList((prev) => prev.filter((a) => a.day !== day));
    };

    return (
        <div className="space-y-6">
            {/* SERVICE FORM */}
            <div className="space-y-4">
                <Input
                    placeholder="Service Name"
                    value={serviceName}
                    onChange={(e) => setServiceName(e.target.value)}
                />

                <div className="flex gap-4">
                    <Input
                        placeholder="Price"
                        value={price}
                        onChange={(e) => setPrice(e.target.value)}
                    />
                    <Input
                        placeholder="Duration (minutes)"
                        value={duration}
                        onChange={(e) => setDuration(e.target.value)}
                    />
                </div>

                <Input
                    placeholder="Location"
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                />

                <textarea
                    className="w-full p-2 rounded-md bg-black border"
                    placeholder="Description"
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                />
            </div>

            {/* AVAILABILITY SECTION */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Availability</h2>

                {/* Add Button */}
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button>Add Availability</Button>
                    </DialogTrigger>

                    <DialogContent>
                        <DialogHeader>
                            <DialogTitle>Add Availability</DialogTitle>
                        </DialogHeader>

                        <div className="space-y-4">
                            {/* Day */}
                            <Select onValueChange={(val) => setDay(val as WeekDay)}>
                                <SelectTrigger>
                                    <SelectValue placeholder="Select Day" />
                                </SelectTrigger>
                                <SelectContent>
                                    {Object.values(WeekDay).map((d) => (
                                        <SelectItem key={d} value={d}>
                                            {d}
                                        </SelectItem>
                                    ))}
                                </SelectContent>
                            </Select>

                            {/* Time */}
                            <div className="flex gap-4">
                                <Input
                                    type="time"
                                    value={startTime}
                                    onChange={(e) => setStartTime(e.target.value)}
                                />
                                <Input
                                    type="time"
                                    value={endTime}
                                    onChange={(e) => setEndTime(e.target.value)}
                                />
                            </div>

                            {/* Active */}
                            <div className="flex items-center justify-between">
                                <span>Active</span>
                                <Switch checked={isActive} onCheckedChange={setIsActive} />
                            </div>

                            <Button onClick={addAvailability} className="w-full">
                                Save
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* LIST */}
                <div className="space-y-2">
                    {availabilityList.map((a) => (
                        <div
                            key={a.day}
                            className="flex justify-between items-center border p-2 rounded"
                        >
                            <div>
                                <p className="font-medium">{a.day}</p>
                                <p className="text-sm text-gray-400">
                                    {a.startTime} - {a.endTime}
                                </p>
                            </div>

                            <Button
                                variant="destructive"
                                onClick={() => removeAvailability(a.day)}
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            {/* SUBMIT */}
            <Button className="w-full" onClick={() => router.push(`/workspace/${workspaceId}/setup-booking-forms`) }>Save Service</Button>
        </div>
    );
}
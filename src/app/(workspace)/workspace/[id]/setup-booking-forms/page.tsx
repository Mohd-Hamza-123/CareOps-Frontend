"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { useParams, useRouter } from "next/navigation";

// MOCK DATA (replace with API)
const mockForms = [
    { id: 1, name: "Contact Form" },
    { id: 2, name: "Intake Form" },
];

const mockServices = [
    { id: 1, name: "Dental Checkup" },
    { id: 2, name: "Teeth Cleaning" },
];

interface Mapping {
    serviceId: number;
    formId: number;
    autoSend: boolean;
}

export default function PostBookingFormsPage() {
    const params = useParams()
    const router = useRouter()
    const { id: workspaceId } = params
    console.log(workspaceId)
    const [mappings, setMappings] = useState<Mapping[]>([]);
    const [selectedService, setSelectedService] = useState("");
    const [selectedForm, setSelectedForm] = useState("");
    const [autoSend, setAutoSend] = useState(true);

    const addMapping = () => {
        if (!selectedService || !selectedForm) return;

        setMappings([
            ...mappings,
            {
                serviceId: Number(selectedService),
                formId: Number(selectedForm),
                autoSend,
            },
        ]);

        setSelectedService("");
        setSelectedForm("");
        setAutoSend(true);
    };

    const handleSave = async () => {
        console.log("Mappings:", mappings);
        router.push(`/workspace/${workspaceId}/setup-inventory`)
        // TODO: send to backend
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Post-Booking Forms</CardTitle>
                <CardDescription>
                    Send forms automatically after booking
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* CREATE MAPPING */}
                <div className="space-y-4">
                    {/* SERVICE */}
                    <div>
                        <Label>Select Service</Label>
                        <Select
                            value={selectedService}
                            onValueChange={setSelectedService}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Choose service" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockServices.map((s) => (
                                    <SelectItem
                                        key={s.id}
                                        value={String(s.id)}
                                    >
                                        {s.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* FORM */}
                    <div>
                        <Label>Select Form</Label>
                        <Select
                            value={selectedForm}
                            onValueChange={setSelectedForm}
                        >
                            <SelectTrigger>
                                <SelectValue placeholder="Choose form" />
                            </SelectTrigger>
                            <SelectContent>
                                {mockForms.map((f) => (
                                    <SelectItem
                                        key={f.id}
                                        value={String(f.id)}
                                    >
                                        {f.name}
                                    </SelectItem>
                                ))}
                            </SelectContent>
                        </Select>
                    </div>

                    {/* AUTO SEND */}
                    <div className="flex items-center justify-between">
                        <div>
                            <p className="font-medium">
                                Auto Send After Booking
                            </p>
                            <p className="text-sm text-muted-foreground">
                                Automatically send this form after booking
                            </p>
                        </div>

                        <Switch
                            checked={autoSend}
                            onCheckedChange={setAutoSend}
                        />
                    </div>

                    <Button
                        onClick={addMapping}
                        variant="outline"
                        className="w-full"
                    >
                        Add Mapping
                    </Button>
                </div>

                {/* LIST */}
                <div className="space-y-3">
                    {mappings.map((m, i) => {
                        const service = mockServices.find(
                            (s) => s.id === m.serviceId
                        );
                        const form = mockForms.find(
                            (f) => f.id === m.formId
                        );

                        return (
                            <div
                                key={i}
                                className="border rounded-lg p-3 flex justify-between"
                            >
                                <div>
                                    <p className="font-medium">
                                        {service?.name}
                                    </p>
                                    <p className="text-sm text-muted-foreground">
                                        → {form?.name}
                                    </p>
                                </div>

                                <p className="text-xs">
                                    {m.autoSend
                                        ? "Auto Send"
                                        : "Manual"}
                                </p>
                            </div>
                        );
                    })}
                </div>

                {/* SAVE */}
                <Button onClick={handleSave} className="w-full">
                    Save & Continue
                </Button>
            </CardContent>
        </Card>
    );
}
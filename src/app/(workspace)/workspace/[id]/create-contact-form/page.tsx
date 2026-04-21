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
import { Trash2, Plus } from "lucide-react";

type FieldType = "text" | "email" | "phone" | "textarea";

interface Field {
    id: string;
    label: string;
    type: FieldType;
    required: boolean;
}

export default function ContactFormBuilder() {
    const [fields, setFields] = useState<Field[]>([
        {
            id: "name",
            label: "Name",
            type: "text",
            required: true,
        },
        {
            id: "email",
            label: "Email",
            type: "email",
            required: true,
        },
        {
            id: "message",
            label: "Message",
            type: "textarea",
            required: false,
        },
    ]);

    const addField = () => {
        setFields([
            ...fields,
            {
                id: crypto.randomUUID(),
                label: "New Field",
                type: "text",
                required: false,
            },
        ]);
    };

    const updateField = (id: string, key: keyof Field, value: any) => {
        setFields((prev) =>
            prev.map((f) =>
                f.id === id ? { ...f, [key]: value } : f
            )
        );
    };

    const removeField = (id: string) => {
        setFields((prev) => prev.filter((f) => f.id !== id));
    };

    const handleSave = async () => {
        console.log("Form Schema:", fields);

        // TODO: send to API
        // await fetch("/api/forms", {...})
        window.location.href = "/onboarding/bookings";
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Contact Form Builder</CardTitle>
                <CardDescription>
                    Create a form to capture customer inquiries
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* FIELD LIST */}
                <div className="space-y-4">
                    {fields.map((field) => (
                        <div
                            key={field.id}
                            className="border rounded-lg p-4 space-y-3"
                        >
                            <div className="flex justify-between items-center">
                                <Label>Field</Label>
                                <Trash2
                                    className="w-4 h-4 cursor-pointer text-red-500"
                                    onClick={() =>
                                        removeField(field.id)
                                    }
                                />
                            </div>

                            {/* LABEL */}
                            <Input
                                value={field.label}
                                onChange={(e) =>
                                    updateField(
                                        field.id,
                                        "label",
                                        e.target.value
                                    )
                                }
                                placeholder="Field Label"
                            />

                            {/* TYPE */}
                            <select
                                value={field.type}
                                onChange={(e) =>
                                    updateField(
                                        field.id,
                                        "type",
                                        e.target.value
                                    )
                                }
                                className="w-full border rounded-md p-2 bg-background"
                            >
                                <option value="text">Text</option>
                                <option value="email">Email</option>
                                <option value="phone">Phone</option>
                                <option value="textarea">
                                    Textarea
                                </option>
                            </select>

                            {/* REQUIRED */}
                            <div className="flex items-center justify-between">
                                <Label>Required</Label>
                                <Switch
                                    checked={field.required}
                                    onCheckedChange={(val) =>
                                        updateField(
                                            field.id,
                                            "required",
                                            val
                                        )
                                    }
                                />
                            </div>
                        </div>
                    ))}
                </div>

                {/* ADD FIELD */}
                <Button
                    variant="outline"
                    onClick={addField}
                    className="w-full flex gap-2"
                >
                    <Plus className="w-4 h-4" />
                    Add Field
                </Button>

                {/* SAVE */}
                <Button onClick={handleSave} className="w-full">
                    Save & Continue
                </Button>
            </CardContent>
        </Card>
    );
}
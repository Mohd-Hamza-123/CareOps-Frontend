"use client";

import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
    Select,
    SelectTrigger,
    SelectValue,
    SelectContent,
    SelectItem,
} from "@/components/ui/select";

// import { FormField, FieldType } from "@/types"; // adjust path

type Props = {
    field: any // || FormField;
    value: any;
    onChange: (name: string, value: any) => void;
};

export default function FieldRenderer({ field, value, onChange }: Props) {
    const commonProps = {
        id: field.name,
        required: field.isRequired,
        placeholder: field.placeholder || "",
    };

    return (
        <div className="space-y-2">
            <Label htmlFor={field.name}>
                {field.label} {field.isRequired && "*"}
            </Label>

            {/* TEXT / EMAIL / NUMBER */}
            {(field.type === "TEXT" ||
                field.type === "EMAIL" ||
                field.type === "NUMBER") && (
                    <Input
                        {...commonProps}
                        type={
                            field.type === "EMAIL"
                                ? "email"
                                : field.type === "NUMBER"
                                    ? "number"
                                    : "text"
                        }
                        value={value || ""}
                        onChange={(e) => onChange(field.name, e.target.value)}
                    />
                )}

            {/* TEXTAREA */}
            {field.type === "TEXTAREA" && (
                <Textarea
                    {...commonProps}
                    value={value || ""}
                    onChange={(e) => onChange(field.name, e.target.value)}
                />
            )}

            {/* SELECT */}
            {field.type === "SELECT" && field.options && (
                <Select onValueChange={(val) => onChange(field.name, val)}>
                    <SelectTrigger>
                        <SelectValue placeholder={field.placeholder} />
                    </SelectTrigger>
                    <SelectContent>
                        {Array.isArray(field.options) &&
                            field.options.map((opt: string, i: number) => (
                                <SelectItem key={i} value={opt}>
                                    {opt}
                                </SelectItem>
                            ))}
                    </SelectContent>
                </Select>
            )}

            {/* CHECKBOX */}
            {field.type === "CHECKBOX" && (
                <div className="flex items-center gap-2">
                    <Checkbox
                        checked={!!value}
                        onCheckedChange={(val) => onChange(field.name, val)}
                    />
                    <span>{field.label}</span>
                </div>
            )}

            {field.helpText && (
                <p className="text-sm text-muted-foreground">{field.helpText}</p>
            )}
        </div>
    );
}
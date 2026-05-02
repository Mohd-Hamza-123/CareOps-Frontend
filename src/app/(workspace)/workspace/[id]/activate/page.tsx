"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { CheckCircle, XCircle } from "lucide-react";
import {
    Card,
    CardContent,
    CardHeader,
    CardTitle,
    CardDescription,
} from "@/components/ui/card";

// MOCK STATE (replace with API)

const mockStatus = {
    hasChannel: true,
    hasService: true,
    hasAvailability: true,
};

export default function ActivatePage() {
    const router = useRouter()
    const [status, setStatus] = useState(mockStatus);
    const [loading, setLoading] = useState(false);

    const allValid =
        status.hasChannel &&
        status.hasService &&
        status.hasAvailability;

    const handleActivate = async () => {
        if (!allValid) return;

        setLoading(true);

        try {
            console.log("Activating workspace...");
            router.push(`/dashboard`)
            // TODO: API call
            // await fetch("/api/workspace/activate", {...})

        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    const Item = ({
        label,
        valid,
    }: {
        label: string;
        valid: boolean;
    }) => (
        <div className="flex items-center justify-between border rounded-lg p-3">
            <p className="font-medium">{label}</p>

            {valid ? (
                <CheckCircle className="text-green-500 w-5 h-5" />
            ) : (
                <XCircle className="text-red-500 w-5 h-5" />
            )}
        </div>
    );

    return (
        <Card className="max-w-2xl mx-auto">
            <CardHeader>
                <CardTitle>Activate Workspace</CardTitle>
                <CardDescription>
                    Make sure everything is set up before going live
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* CHECKLIST */}
                <div className="space-y-3">
                    <Item
                        label="Communication Channel Connected"
                        valid={status.hasChannel}
                    />

                    <Item
                        label="Service Created"
                        valid={status.hasService}
                    />

                    <Item
                        label="Availability Configured"
                        valid={status.hasAvailability}
                    />
                </div>

                {/* WARNING */}
                {!allValid && (
                    <div className="text-sm text-red-500">
                        Please complete all required steps before activation.
                    </div>
                )}

                {/* BUTTON */}
                <Button
                    disabled={!allValid || loading}
                    onClick={handleActivate}
                    className="w-full"
                >
                    {loading ? "Activating..." : "Activate Workspace"}
                </Button>
            </CardContent>
        </Card>
    );
}

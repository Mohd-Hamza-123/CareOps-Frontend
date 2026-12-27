"use client";

import { useState } from "react";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useParams, useRouter } from "next/navigation";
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
import BookingFormDialog from "@/components/forms/BookingFormDialog";
import FormList from "@/components/forms/Formlist";


export default function PostBookingFormsPage() {
    const params = useParams()
    const router = useRouter()
    const { id: workspaceId } = params
    // console.log(workspaceId)

    return (
        <div>
            <Card>
                <CardHeader>
                    <CardTitle>Post Booking Form</CardTitle>
                </CardHeader>

                <CardContent>
                    <BookingFormDialog workspaceId={Number(workspaceId)} />
                </CardContent>
            </Card>
            <div>
                <h2 className="text-lg font-semibold mb-2">Booking Forms</h2>
                <FormList workspaceId={Number(workspaceId)} type="BOOKING" />
            </div>

            <div className="flex justify-center">
                <Button className="w-full" onClick={() => router.push(`/workspace/${workspaceId}/setup-inventory`)}>Continue</Button>
            </div>
        </div>
    );
}
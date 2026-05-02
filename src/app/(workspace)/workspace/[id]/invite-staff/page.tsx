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
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { Trash2 } from "lucide-react";
import { useParams, useRouter } from "next/navigation";

interface Staff {
    id: string;
    email: string;
    role: string;
}

export default function StaffPage() {

    const router = useRouter()
    const params = useParams()
    
    const { id: workspaceId } = params;
    const [staffList, setStaffList] = useState<Staff[]>([]);
    const [email, setEmail] = useState("");
    const [role, setRole] = useState("STAFF");

    const addStaff = () => {
        if (!email) return;

        setStaffList([
            ...staffList,
            {
                id: crypto.randomUUID(),
                email,
                role,
            },
        ]);

        setEmail("");
    };

    const removeStaff = (id: string) => {
        setStaffList((prev) => prev.filter((s) => s.id !== id));
    };

    const handleSave = async () => {
        console.log("Staff:", staffList);
        router.push(`/workspace/${workspaceId}/activate`)
        // TODO: API call
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Add Staff</CardTitle>
                <CardDescription>
                    Invite team members to manage daily operations
                </CardDescription>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* ADD STAFF */}
                <div className="space-y-4">
                    <div>
                        <Label>Email</Label>
                        <Input
                            placeholder="staff@business.com"
                            value={email}
                            onChange={(e) =>
                                setEmail(e.target.value)
                            }
                        />
                    </div>

                    <div>
                        <Label>Role</Label>
                        <Select
                            value={role}
                            onValueChange={setRole}
                        >
                            <SelectTrigger>
                                <SelectValue />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="STAFF">
                                    Staff
                                </SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <Button
                        onClick={addStaff}
                        variant="outline"
                        className="w-full"
                    >
                        Add Staff Member
                    </Button>
                </div>

                {/* LIST */}
                <div className="space-y-3">
                    {staffList.map((s) => (
                        <div
                            key={s.id}
                            className="border rounded-lg p-3 flex justify-between items-center"
                        >
                            <div>
                                <p className="font-medium">
                                    {s.email}
                                </p>
                                <p className="text-sm text-muted-foreground">
                                    {s.role}
                                </p>
                            </div>

                            <Trash2
                                className="w-4 h-4 text-red-500 cursor-pointer"
                                onClick={() =>
                                    removeStaff(s.id)
                                }
                            />
                        </div>
                    ))}
                </div>

                {/* SAVE */}
                <Button onClick={handleSave} className="w-full">
                    Save & Continue
                </Button>
            </CardContent>
        </Card>
    );
}
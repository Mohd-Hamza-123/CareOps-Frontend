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
} from "@/components/ui/card";
import { useParams, useRouter } from "next/navigation";

interface Resource {
    id: string;
    name: string;
    quantity: number;
    threshold: number;
}

export default function InventoryPage() {
    const params = useParams();
    const { id: workspaceId } = params;
    const router = useRouter();
    const [resources, setResources] = useState<Resource[]>([]);
    const [name, setName] = useState("");
    const [quantity, setQuantity] = useState("");
    const [threshold, setThreshold] = useState("");

    const addResource = () => {
        setResources([
            ...resources,
            {
                id: crypto.randomUUID(),
                name,
                quantity: Number(quantity),
                threshold: Number(threshold),
            },
        ]);

        setName("");
        setQuantity("");
        setThreshold("");
    };

    return (
        <Card className="max-w-3xl mx-auto">
            <CardHeader>
                <CardTitle>Inventory Setup</CardTitle>
            </CardHeader>

            <CardContent className="space-y-6">
                {/* CREATE */}
                <div className="space-y-4">
                    <div>
                        <Label>Resource Name</Label>
                        <Input
                            value={name}
                            onChange={(e) =>
                                setName(e.target.value)
                            }
                        />
                    </div>

                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label>Quantity</Label>
                            <Input
                                type="number"
                                value={quantity}
                                onChange={(e) =>
                                    setQuantity(e.target.value)
                                }
                            />
                        </div>

                        <div>
                            <Label>Low Stock Threshold</Label>
                            <Input
                                type="number"
                                value={threshold}
                                onChange={(e) =>
                                    setThreshold(e.target.value)
                                }
                            />
                        </div>
                    </div>

                    <Button onClick={addResource} className="w-full">
                        Add Resource
                    </Button>
                </div>

                {/* LIST */}
                <div className="space-y-3">
                    {resources.map((r) => (
                        <div
                            key={r.id}
                            className="border rounded-lg p-3 flex justify-between"
                        >
                            <div>
                                <p className="font-medium">{r.name}</p>
                                <p className="text-sm text-muted-foreground">
                                    Qty: {r.quantity} | Threshold: {r.threshold}
                                </p>
                            </div>
                        </div>
                    ))}
                </div>

                <Button className="w-full" onClick={()=> router.push(`/workspace/${workspaceId}/invite-staff`)} >
                    Save & Continue
                </Button>
            </CardContent>
        </Card>
    );
}
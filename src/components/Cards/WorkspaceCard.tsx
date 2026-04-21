import React, { memo } from 'react'
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Trash2 } from "lucide-react";
import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog";

function WorkspaceCard({ ws, onDelete }: { ws: any, onDelete?: (id: number) => void }) {

    const router = useRouter();

    const handleOpen = (id: number, status: string) => {
        if (status === "active") {
            router.push(`/workspace/${id}`);
        } else {
            router.push(`/workspace/${id}/create-workspace`);
        }
    }

    const handleDelete = () => {
        onDelete?.(ws.id);
    }

    return (
        <Card
            key={ws.id}
            className="cursor-pointer hover:shadow-lg transition"
            onClick={() => handleOpen(ws.id, ws.status)}
        >
            <CardContent className="p-5 space-y-2">
                <div className="flex items-start justify-between">
                    <h2 className="font-semibold text-lg">{ws.name}</h2>

                    {/* Delete Button + AlertDialog */}
                    <AlertDialog>
                        <AlertDialogTrigger asChild>
                            <Button
                                size="icon"
                                variant="ghost"
                                className="text-muted-foreground hover:text-destructive hover:bg-destructive/10 h-8 w-8"
                                onClick={(e) => e.stopPropagation()} // prevent card click
                            >
                                <Trash2 className="h-4 w-4" />
                            </Button>
                        </AlertDialogTrigger>

                        <AlertDialogContent onClick={(e) => e.stopPropagation()}>
                            <AlertDialogHeader>
                                <AlertDialogTitle>Delete Workspace</AlertDialogTitle>
                                <AlertDialogDescription>
                                    Are you sure you want to delete <span className="font-medium text-foreground">"{ws.name}"</span>?
                                    This action cannot be undone.
                                </AlertDialogDescription>
                            </AlertDialogHeader>
                            <AlertDialogFooter>
                                <AlertDialogCancel>Cancel</AlertDialogCancel>
                                <AlertDialogAction
                                    className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
                                    onClick={handleDelete}
                                >
                                    Delete
                                </AlertDialogAction>
                            </AlertDialogFooter>
                        </AlertDialogContent>
                    </AlertDialog>
                </div>

                <p className="text-sm text-muted-foreground">{ws.address}</p>
                <p className="text-sm text-muted-foreground">{ws.status}</p>

                <Button
                    size="sm"
                    className="mt-3"
                    onClick={(e) => {
                        e.stopPropagation();
                        handleOpen(ws.id, ws.status);
                    }}
                >
                    Open Workspace
                </Button>
            </CardContent>
        </Card>
    )
}

export default memo(WorkspaceCard)
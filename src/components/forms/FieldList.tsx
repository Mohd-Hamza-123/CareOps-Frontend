import React from 'react'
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
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";
import { api } from '@/lib/api';
import { Badge } from '../ui/badge';
import { Input } from '../ui/input';
import { Button } from '../ui/button';
import { Checkbox } from '../ui/checkbox';
import { useQuery } from '@tanstack/react-query'
import { Card, CardContent } from "@/components/ui/card";

export default function FieldList({ workspaceId, form, open, onClose }: { workspaceId: number, form: any, open: boolean, onClose: () => void }) {

    const formId = form?.id
    const { data, isPending, isError, error } = useQuery({
        queryKey: ['formFields', formId],
        queryFn: () => api.getFormFields(workspaceId, formId as number),
        enabled: Boolean(formId),
    })

    const fields = data?.fields || []
    return (
        <div className="space-y-4">
            <Dialog open={open} onOpenChange={onClose}>
                <DialogContent className="w-[90vw]! max-w-[90vw]! sm:max-w-[90vw]! h-[85vh] flex flex-col">

                    <DialogHeader>
                        <DialogTitle>
                            Form Builder — {form?.name}
                        </DialogTitle>
                    </DialogHeader>

                    {/*  Scroll wrapper  */}
                    <div className="flex-1 overflow-y-auto space-y-4 pr-2">
                        {fields.map((field: any, index: number) => (
                            <Card key={field.id}>
                                <CardContent className="space-y-4 p-4">

                                    {/* Header */}
                                    <div className="flex items-center justify-between">
                                        <div className="flex items-center gap-2">
                                            <Badge variant="secondary">
                                                Field {index + 1}
                                            </Badge>
                                            <Badge variant="destructive">
                                                {field.isRequired ? "Required" : "optional"}
                                            </Badge>
                                        </div>

                                        {!field.isSystem && (
                                            <AlertDialog>
                                                <AlertDialogTrigger asChild>
                                                    <Button variant="destructive" size="sm">
                                                        Remove
                                                    </Button>
                                                </AlertDialogTrigger>

                                                <AlertDialogContent>
                                                    <AlertDialogHeader>
                                                        <AlertDialogTitle>
                                                            Delete this field?
                                                        </AlertDialogTitle>
                                                        <AlertDialogDescription>
                                                            This action cannot be undone. This will permanently remove the field from your form.
                                                        </AlertDialogDescription>
                                                    </AlertDialogHeader>

                                                    <AlertDialogFooter>
                                                        <AlertDialogCancel>Cancel</AlertDialogCancel>
                                                        <AlertDialogAction
                                                            onClick={() => {
                                                                // 🔥 KEEP YOUR EXISTING LOGIC HERE
                                                                // Example (if you already had this somewhere):
                                                                // setFields(prev => prev.filter(f => f.id !== field.id))
                                                            }}
                                                        >
                                                            Delete
                                                        </AlertDialogAction>
                                                    </AlertDialogFooter>
                                                </AlertDialogContent>
                                            </AlertDialog>
                                        )}
                                    </div>

                                    {/* Label */}
                                    <div className="space-y-1">
                                        <p className="text-sm font-medium">Label</p>
                                        <Input
                                            placeholder="Full Name"
                                            value={field.label}
                                        />
                                    </div>

                                    {/* Type */}
                                    {!field.isSystem && (
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">Field Type</p>
                                            <Select value={field.type}>
                                                <SelectTrigger>
                                                    <SelectValue />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    <SelectItem value="TEXT">Text</SelectItem>
                                                    <SelectItem value="EMAIL">Email</SelectItem>
                                                    <SelectItem value="NUMBER">Number</SelectItem>
                                                    <SelectItem value="TEXTAREA">Textarea</SelectItem>
                                                    <SelectItem value="SELECT">Select</SelectItem>
                                                    <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                                                    <SelectItem value="RADIO">Radio</SelectItem>
                                                </SelectContent>
                                            </Select>
                                        </div>
                                    )}

                                    {/* Placeholder */}
                                    {field.type !== "CHECKBOX" && (
                                        <div className="space-y-1">
                                            <p className="text-sm font-medium">
                                                Placeholder
                                            </p>
                                            <Input
                                                placeholder={field.placeholder}

                                            />
                                        </div>
                                    )}

                                    {/* Required */}
                                    <div className="flex items-center space-x-2">
                                        <Checkbox checked={field.isRequired} />
                                        <span className="text-sm">Required</span>
                                    </div>

                                </CardContent>
                            </Card>
                        ))}
                    </div>

                </DialogContent>
            </Dialog>
        </div>
    )
}

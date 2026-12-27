"use client";

import { toast } from "sonner";
import { api } from "@/lib/api";
import { useEffect, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { Spinner } from "@/components/ui/spinner";
import { Textarea } from "@/components/ui/textarea";
import { useMutation, useQuery } from "@tanstack/react-query";
import { useParams, useRouter } from "next/navigation";
import { useForm, useFieldArray } from "react-hook-form";
import { Availability, WeekDay } from "@/types/workspace";
import {
    Dialog,
    DialogContent,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select";


type FormValues = {
    price: string;
    duration: string;
    location: string;
    service: string;
    description: string;
    availabilityList: Availability[];
};

export default function ServiceForm() {

    const router = useRouter();
    const params = useParams();
    const { id: workspaceId } = params;

    const [open, setOpen] = useState(false);
    // dialog state
    const [endTime, setEndTime] = useState("");
    const [startTime, setStartTime] = useState("");
    const [isActive, setIsActive] = useState(true);
    const [day, setDay] = useState<WeekDay | "">("");

    const { handleSubmit, register, control, reset } = useForm<FormValues>({
        defaultValues: {
            price: "",
            duration: "",
            location: "",
            service: "",
            description: "",
            availabilityList: [],
        },
    });

    const { append, remove, fields } = useFieldArray({
        control,
        name: "availabilityList",
    });

    const { data, error, isError } = useQuery({
        queryKey: ["workspace", workspaceId],
        queryFn: async () => api.getServices(Number(workspaceId)),
    });

    useEffect(() => {
        if (isError) {
            toast.error(error instanceof Error ? error.message : "Something went wrong");
        }
    }, [])

    const services = data?.data || []
    console.log(services)

    const mutation = useMutation({
        mutationFn: async (data: any) => api.createService(Number(workspaceId), data),
        onSuccess: (data) => {
            // console.log(data)
            reset()
        },
        onError: (err) => {
            // console.log(err)
            toast.error(err.message)
        }
    });


    const addAvailability = () => {
        if (!day || !startTime || !endTime) return;

        const exists = fields.find((a) => a.day === day);
        if (exists) {
            toast.error("Day already added");
            return;
        }

        append({
            day,
            startTime,
            endTime,
            isActive,
        });

        // reset dialog
        setDay("");
        setStartTime("");
        setEndTime("");
        setIsActive(true);
        setOpen(false);
    };

    const onSubmit = (data: FormValues) => {
        // console.log(data);
        const availability = data.availabilityList
        delete data.availabilityList
        mutation.mutate({ availability, service: data });
    };

    return (
        <form className="space-y-6" onSubmit={handleSubmit(onSubmit)}>
            {/* SERVICE FORM */}
            <div className="space-y-4">
                <Input placeholder="Service Name" {...register("service")} />

                <div className="flex gap-4">
                    <Input placeholder="Price" {...register("price")} />
                    <Input placeholder="Duration (minutes)" {...register("duration")} />
                </div>

                <Input placeholder="Location" {...register("location")} />

                <Textarea
                    className="w-full p-2 rounded-md bg-black border"
                    placeholder="Description"
                    {...register("description")}
                />
            </div>

            {/* AVAILABILITY SECTION */}
            <div className="space-y-4">
                <h2 className="text-lg font-semibold">Availability</h2>

                {/* Dialog */}
                <Dialog open={open} onOpenChange={setOpen}>
                    <DialogTrigger asChild>
                        <Button type="button">Add Availability</Button>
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

                            <Button type="button" onClick={addAvailability} className="w-full">
                                Save
                            </Button>
                        </div>
                    </DialogContent>
                </Dialog>

                {/* LIST */}
                <div className="space-y-2">
                    {fields.map((a, index) => (
                        <div
                            key={a.id}
                            className="flex justify-between items-center border p-2 rounded"
                        >
                            <div>
                                <p className="font-medium">{a.day}</p>
                                <p className="text-sm text-gray-400">
                                    {a.startTime} - {a.endTime}
                                </p>
                            </div>

                            <Button
                                type="button"
                                variant="destructive"
                                onClick={() => remove(index)}
                            >
                                Remove
                            </Button>
                        </div>
                    ))}
                </div>
            </div>

            {/* SUBMIT */}
            <Button className="w-full" type="submit" disabled={mutation.isPending}>
                {mutation.isPending ? <Spinner /> : "Save Service"}
            </Button>
            <Button
                className="w-full"
                onClick={() => router.push(`/workspace/${workspaceId}/setup-booking-forms`)} >
                continue
            </Button>
        </form>
    );
}
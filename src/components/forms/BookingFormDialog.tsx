import React, { useState } from 'react'
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from '../ui/dialog'
import { Button } from '../ui/button'
import { Input } from '../ui/input'
import { Switch } from '../ui/switch'
import { Spinner } from '../ui/spinner'
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { toast } from 'sonner'
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../ui/select'
import { api } from '@/lib/api'

export default function BookingFormDialog({ workspaceId }: { workspaceId: number }) {

    const queryClient = useQueryClient()
    const [name, setName] = useState("");
    const [open, setOpen] = useState(false)
    const [channelId, setChannelId] = useState("");
    const [serviceId, setServiceId] = useState("");
    const [autoReply, setAutoReply] = useState(true)

    const { data, isPending, isError, error } = useQuery({
        queryKey: ['communicationChannels', workspaceId],
        queryFn: () => api.getCommunicationChannels(workspaceId)
    })

    const { data: service } = useQuery({
        queryKey: ['services', workspaceId],
        queryFn: () => api.getServices(workspaceId)
    })

    const services = service?.data || []
    const channels = data?.data || []

    const mutation = useMutation({
        mutationFn: api.createForm,
        onSuccess: () => {
            toast.success("Form Created")
            queryClient.refetchQueries({ queryKey: ["forms"] })
            setOpen(false);
        },
        onError: (error) => {
            console.log(error);
            toast.error(error.message)
        },
    });

    const handleCreate = () => {
        mutation.mutate({ workspaceId, channelId: Number(channelId), serviceId: Number(serviceId), name, autoReply, type: "BOOKING" })
        setOpen(false)
    }

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button className="w-full" onClick={() => setOpen(true)}>
                    New Form
                </Button>
            </DialogTrigger>

            <DialogContent>
                <DialogHeader>
                    <DialogTitle>Create Form For Booking</DialogTitle>
                </DialogHeader>

                <div className="space-y-4">

                    <Input
                        value={name}
                        placeholder="Form Name"
                        onChange={(e) => setName(e.target.value)}
                    />

                    <Select onValueChange={setChannelId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Communication Channel" />
                        </SelectTrigger>

                        <SelectContent className="w-full">
                            {channels.map((channel: any) => (
                                <SelectItem key={channel.id} value={channel.id}>{channel.type}</SelectItem>
                            ))}
                            {channels.length === 0 && <SelectItem value="1">No Channels</SelectItem>}
                        </SelectContent>
                    </Select>

                    <Select onValueChange={setServiceId}>
                        <SelectTrigger>
                            <SelectValue placeholder="Select Service" />
                        </SelectTrigger>

                        <SelectContent className="w-full">
                            {services.map((service: any) => (
                                <SelectItem key={service.id} value={service.id}>{service.name}</SelectItem>
                            ))}
                            {services.length === 0 && <SelectItem value="1">No Services</SelectItem>}
                        </SelectContent>
                    </Select>

                    <div className="flex items-center justify-between">
                        <span className="text-sm">Auto Reply</span>
                        <Switch onCheckedChange={setAutoReply} checked={autoReply} />
                    </div>

                    <Button onClick={handleCreate} className="w-full" disabled={mutation.isPending}>
                        {mutation.isPending ? <Spinner /> : "Create"}
                    </Button>

                </div>
            </DialogContent>
        </Dialog>
    )
}

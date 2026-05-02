// CreateFormDialog.tsx
"use client"
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { toast } from "sonner";
import { api } from "@/lib/api";
import { useState } from "react";
import { Switch } from "../ui/switch";
import ErrorState from "../ErrorState";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { Select, SelectItem, SelectContent, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Spinner } from "../ui/spinner";

export default function CreateFormDialog({ workspaceId }: { workspaceId: number }) {

  const router = useRouter()
  const queryClient = useQueryClient()
  const [name, setName] = useState("");
  const [open, setOpen] = useState(false);
  const [channelId, setChannelId] = useState("");
  const [autoReply, setAutoReply] = useState(true);
  
  const { data, isPending, isError, error } = useQuery({
    queryKey: ['communicationChannels', workspaceId],
    queryFn: () => api.getCommunicationChannels(workspaceId)
  })

  const channels = data?.data || []
  // console.log(channels)

  const mutation = useMutation({
    mutationFn: ({ workspaceId, channelId }: { workspaceId: number; channelId: number, name: string, autoReply: boolean }) =>
      api.createContactForm(workspaceId, channelId, name, autoReply, "CONTACT"),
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

  const handleCreate = async () => {
    // console.log(channelId)
    if (!channelId) return
    mutation.mutate({
      workspaceId,
      channelId: Number(channelId),
      name,
      autoReply
    });
    // after create → move to field builder (important)
  };

  if (isPending) return <div>Fetching communication Channels</div>

  if (isError) return <ErrorState message={error.message} />


  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button className="w-full" onClick={() => setOpen(true)}>
          New Form
        </Button>
      </DialogTrigger>

      <DialogContent>
        <DialogHeader>
          <DialogTitle>Create Contact Form</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">

          <Input
            placeholder="Form Name"
            value={name}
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

          <div className="flex items-center justify-between">
            <span className="text-sm">Auto Reply</span>
            <Switch onCheckedChange={setAutoReply} checked={autoReply} />
          </div>

          <Button onClick={handleCreate} className="w-full" disabled={mutation.isPending}>
            {mutation.isPending ? <Spinner/> : "Create"}
          </Button>

        </div>
      </DialogContent>
    </Dialog>
  );
}
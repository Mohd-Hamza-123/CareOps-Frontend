"use client"

import { toast } from "sonner"
import { api } from "@/lib/api"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Switch } from "@/components/ui/switch"
import { Spinner } from "@/components/ui/spinner"
import { useMutation } from "@tanstack/react-query"
import { useRouter, useParams } from "next/navigation"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"

type ChannelType = "EMAIL" | "SMS"

export default function SetupCommunicationChannel() {

  const router = useRouter()
  const params = useParams()
  const { id: workspaceId } = params
  const [isActive, setIsActive] = useState(true)
  const [type, setType] = useState<ChannelType>("EMAIL")

  const mutation = useMutation({
    mutationFn: api.createCommunicationChannel,
    onSuccess: (data) => {
      // console.log(data)
      toast.success(data?.message || "Communication channel created successfully")
      router.push(`/workspace/${workspaceId}/create-contact-form`)
    },
    onError: (error) => {
      console.log(error)
      toast.error(error?.message || "Something went wrong")
    }
  })

  const handleSubmit = async () => {
    mutation.mutate({ type, isActive, workspaceId: Number(workspaceId) })
  }

  return (
    <div className="max-w-2xl mx-auto px-6 py-10 text-white">

      {/* Title */}
      <h1 className="text-2xl font-semibold mb-8">
        Setup Communication Channel
      </h1>

      {/* Select Channel */}
      <div className="mb-6">
        <p className="text-sm text-zinc-400 mb-2">Select Channel</p>

        <Select
          value={type}
          onValueChange={(val: ChannelType) => setType(val)}>
          <SelectTrigger className="w-full h-12 bg-zinc-900 border border-zinc-800">
            <SelectValue />
          </SelectTrigger>

          <SelectContent>
            <SelectItem value="EMAIL" defaultChecked>Email</SelectItem>
            {/* <SelectItem value="SMS">SMS</SelectItem> */}
          </SelectContent>
        </Select>
      </div>

      {/* Active Toggle */}
      <div className="flex items-center justify-between mb-6 p-3 rounded-lg bg-zinc-900 border border-zinc-800">
        <div>
          <p className="text-sm font-medium">Activate Channel</p>
          <p className="text-xs text-zinc-400">
            Enable or disable this communication channel
          </p>
        </div>

        <Switch
          checked={isActive}
          onCheckedChange={setIsActive}
        />
      </div>

      {/* Info text */}
      <p className="text-sm text-zinc-500 mb-8">
        Messages will be sent using CareOps default communication system.
      </p>

      {/* Button */}
      <Button
        onClick={handleSubmit}
        disabled={mutation.isPending}
        className="w-full h-12 bg-black hover:bg-zinc-800 text-white"
      >
        {mutation.isPending ? <Spinner/> : "Continue"}
      </Button>

    </div>
  )
}
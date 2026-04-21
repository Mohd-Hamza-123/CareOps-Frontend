"use client";

import { toast } from "sonner";
import { useRouter } from "next/navigation";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useWorkspace } from "@/hooks/useWorkspace";
import { useForm, Controller } from "react-hook-form";
import { TimezoneSelect } from "@/components/timezone";
import { useMutation, useQueryClient } from "@tanstack/react-query";

type FormValues = {
  name: string;
  address: string;
  contactEmail: string;
  timezone: string;
};

export default function CreateWorkspacePage() {
  const router = useRouter();
  const queryClient = useQueryClient();
  const { createWorkspace } = useWorkspace();

  const {
    register,
    handleSubmit,
    control,
  } = useForm<FormValues>({
    defaultValues: {
      name: "",
      address: "",
      contactEmail: "",
      timezone: "",
    },
  });

  const { mutate, isPending } = useMutation({
    mutationFn: createWorkspace,
    onSuccess: (data) => {
      // console.log(data)
      queryClient.setQueryData(["workspace"], data);
      toast.success(data?.message || "Workspace created successfully");
      const workspaceId = data?.workspaceId
      if (!workspaceId) return
      router.push(`/workspace/${workspaceId}/setup-communication`);
    },
    onError: (error: any) => {
      toast.error(error?.message || "Something went wrong");
    },
  });

  const onSubmit = (data: FormValues) => {
    if (!data.timezone) {
      alert("Please select timezone");
      return;
    }
    mutate(data);
  };

  return (

    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">

      <div className="grid md:grid-cols-2 gap-4">

        <div className="space-y-2">
          <Label>Business Name</Label>
          <Input
            placeholder="Hamza Dental Clinic"
            className="h-11"
            {...register("name", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <Label>Address</Label>
          <Input
            placeholder="Delhi, India"
            className="h-11"
            {...register("address", { required: true })}
          />
        </div>

        <div className="space-y-2">
          <Controller
            control={control}
            name="timezone"
            rules={{ required: true }}
            render={({ field }) => (
              <TimezoneSelect
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />
        </div>

        <div className="space-y-2">
          <Label>Contact Email</Label>
          <Input
            type="email"
            placeholder="you@business.com"
            className="h-11"
            {...register("contactEmail", { required: true })}
          />
        </div>

      </div>

      <Button
        type="submit"
        className="w-full h-11 text-base font-medium"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create Workspace"}
      </Button>

    </form>

  );
}
"use client";

import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm, Controller } from "react-hook-form";
import { TimezoneSelect } from "@/components/timezone";
import { useCreateWorkspace } from "@/hooks/workspace/useCreateWorkspace";
import { WorkspaceFormValues, workspaceSchema } from "@/lib/schemas/workspace.schema";

export default function CreateWorkspacePage() {

  const form = useForm<WorkspaceFormValues>({
    resolver: zodResolver(workspaceSchema),
    defaultValues: {
      name: "",
      address: "",
      contactEmail: "",
      timezone: "",
    },
  });

  const { mutate, isPending } = useCreateWorkspace();

  const {
    register,
    handleSubmit,
    control,
    formState: { errors },
  } = form;

  const onSubmit = (data: WorkspaceFormValues) => {
    mutate(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div className="grid gap-4 md:grid-cols-2">

        {/* Business Name */}
        <div className="space-y-2">
          <Label htmlFor="name">Business Name</Label>

          <Input
            id="name"
            placeholder="Hamza Dental Clinic"
            className="h-11"
            {...register("name")}
          />

          {errors.name && (
            <p className="text-sm text-red-500">
              {errors.name.message}
            </p>
          )}
        </div>

        {/* Address */}
        <div className="space-y-2">
          <Label htmlFor="address">Address</Label>

          <Input
            id="address"
            placeholder="Delhi, India"
            className="h-11"
            {...register("address")}
          />

          {errors.address && (
            <p className="text-sm text-red-500">
              {errors.address.message}
            </p>
          )}
        </div>

        {/* Timezone */}
        <div className="space-y-2">
          <Label>Timezone</Label>

          <Controller
            control={control}
            name="timezone"
            render={({ field }) => (
              <TimezoneSelect
                value={field.value}
                onChange={field.onChange}
              />
            )}
          />

          {errors.timezone && (
            <p className="text-sm text-red-500">
              {errors.timezone.message}
            </p>
          )}
        </div>

        {/* Contact Email */}
        <div className="space-y-2">
          <Label htmlFor="contactEmail">Contact Email</Label>

          <Input
            id="contactEmail"
            type="email"
            placeholder="you@business.com"
            className="h-11"
            {...register("contactEmail")}
          />

          {errors.contactEmail && (
            <p className="text-sm text-red-500">
              {errors.contactEmail.message}
            </p>
          )}
        </div>

      </div>

      <Button
        type="submit"
        className="h-11 w-full text-base font-medium"
        disabled={isPending}
      >
        {isPending ? "Creating..." : "Create Workspace"}
      </Button>
    </form>
  );
}

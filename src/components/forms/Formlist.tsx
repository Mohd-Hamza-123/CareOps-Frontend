"use client";
import { api } from "@/lib/api";
import { useState } from "react";
import FieldList from "./FieldList";
import { Button } from "../ui/button";
import { FileText } from "lucide-react";
import FormBuilderModal from "./FormBuilder";
import { useQuery } from "@tanstack/react-query";
import { Skeleton } from "@/components/ui/skeleton";
import { Card, CardContent } from "@/components/ui/card";

export default function FormList({ workspaceId , type }: { workspaceId: number , type : "CONTACT" | "BOOKING" }) {
  
  const [viewForm, setViewForm] = useState(null);
  const [selectedForm, setSelectedForm] = useState<any>(null);
  const { data, isLoading } = useQuery({
    queryKey: ["forms"],
    queryFn: () => api.getForm(workspaceId,type),
  });

  const forms = data?.forms || []
  // console.log(forms)

  if (isLoading) {
    return (
      <div className="space-y-3">
        {[1, 2, 3].map((i) => (
          <Skeleton key={i} className="h-16 w-full rounded-lg" />
        ))}
      </div>
    )
  }

  if (!data || forms.length === 0) {
    return (
      <div className="text-center py-10 text-muted-foreground">
        No forms created yet. Create atleast one form to get started.
      </div>
    );
  }

  return (
    <div className="space-y-3 w-full">
      <FormBuilderModal
        workspaceId={workspaceId}
        form={selectedForm}
        open={!!selectedForm}
        onClose={() => setSelectedForm(null)}
      />

      <FieldList workspaceId={workspaceId} form={viewForm} open={!!viewForm} onClose={() => setViewForm(null)} />

      {forms.map((form: any) => (
        <Card

          key={form.id}
          className="hover:shadow-md transition-shadow cursor-pointer">
          <CardContent className="flex items-center justify-between p-4">
            {/* Left Section */}
            <div className="flex items-center gap-3">
              <div className="p-2 bg-muted rounded-md">
                <FileText size={18} />
              </div>

              <div>
                <p className="font-medium text-base">{form.name}</p>
                <p className="text-sm text-muted-foreground truncate max-w-50">{form.slug}</p>
              </div>
            </div>

            {/* Right Section */}
            <div className="flex gap-2">
              <Button variant={"secondary"} onClick={() => setSelectedForm(form)} >Add Fields</Button>
              <Button variant={"secondary"} onClick={() => setViewForm(form)} >See Fields</Button>
            </div>
          </CardContent>
        </Card>
      ))}

      
    </div>
  );
}
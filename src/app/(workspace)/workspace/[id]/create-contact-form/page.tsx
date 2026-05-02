"use client";

import { api } from "@/lib/api";
import { useParams } from "next/navigation";
import { useQuery } from "@tanstack/react-query";
import FormList from "@/components/forms/Formlist";
import CreateFormDialog from "@/components/forms/CreateFormDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormsPage() {

  const params = useParams();
  const { id: workspaceId } = params;
  const { data } = useQuery({
    queryKey: ['communicationChannels', workspaceId],
    queryFn: () => api.getCommunicationChannels(Number(workspaceId))
  })

  return (
    <div className="p-6 space-y-6">

      <Card>
        <CardHeader>
          <CardTitle>Create Contact Form</CardTitle>
        </CardHeader>

        <CardContent>
          <CreateFormDialog workspaceId={Number(workspaceId)} />
        </CardContent>
      </Card>

      <div>
        <h2 className="text-lg font-semibold mb-2">Contact Forms</h2>
        <FormList workspaceId={Number(workspaceId)} />
      </div>

    </div>
  );
}
"use client";

import { api } from "@/lib/api";
import { useRouter } from "next/navigation";
import { useParams } from "next/navigation";
import { Button } from "@/components/ui/button";
import { useQuery } from "@tanstack/react-query";
import FormList from "@/components/forms/Formlist";
import CreateFormDialog from "@/components/forms/CreateFormDialog";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function FormsPage() {

  const router = useRouter()
  const params = useParams();
  const { id: workspaceId } = params;
  const { data: channels } = useQuery({
    queryKey: ['communicationChannels', workspaceId],
    queryFn: () => api.getCommunicationChannels(Number(workspaceId))
  })
  const { data, isLoading } = useQuery({
    queryKey: ["forms"],
    queryFn: () => api.getForm(Number(workspaceId), "CONTACT"),
  });

  const forms = data?.forms || []
  console.log(forms)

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
        <FormList workspaceId={Number(workspaceId)} type="CONTACT" />
      </div>

      {forms.length >= 1 && <div className="flex justify-center">
        <Button className="w-full" onClick={() => router.push(`/workspace/${workspaceId}/service`)}>Continue</Button>
      </div>}

    </div>
  );
}
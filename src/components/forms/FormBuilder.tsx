"use client";

import { api } from "@/lib/api";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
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
import { Spinner } from "../ui/spinner";
import { useMutation } from "@tanstack/react-query";
import { toast } from "sonner";
import { Field, FieldType } from "@/types";





const OPTION_TYPES: FieldType[] = ["RADIO", "CHECKBOX"];

export default function FormBuilderModal({
  workspaceId,
  form,
  open,
  onClose,
}: {
  workspaceId: number;
  form: any;
  open: boolean;
  onClose: () => void;
}) {

  const initialField: Field = {
    type: "TEXT",
    name: "",
    label: "",
    placeholder: "",
    isRequired: false,
    options: [],
    order: 0,
  };

  const [currentField, setCurrentField] = useState<Field>(initialField);

  const mutation = useMutation({
    mutationFn: api.createContactFormField,
    onSuccess: () => {
      toast.success("Field Created")
      onClose()
      setCurrentField(initialField);
    },
    onError: (error) => {
      console.log(error);
      toast.error(error.message)
    },
  });

  const handleSave = async () => {
    if (!currentField.label.trim()) {
      alert("Label is required");
      return;
    }
    console.log(currentField);

    mutation.mutate({
      workspaceId,
      formId: form.id,
      field: currentField
    });

  };

  if (!form) return null;

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="w-[90vw]! max-w-[90vw]! sm:max-w-[90vw]! overflow-y-auto h-[85vh]">
        <DialogHeader>
          <DialogTitle>Form Builder — {form.name}</DialogTitle>
        </DialogHeader>

        <Card>
          <CardContent className="space-y-4 p-4 overflow-y-auto">
            {/* Required Badge */}
            <Badge variant="destructive">
              {currentField.isRequired ? "Required" : "Optional"}
            </Badge>

            {/* Label */}
            <div className="space-y-1">
              <p className="text-sm font-medium">Label</p>
              <Input
                placeholder="Enter label..."
                value={currentField.label}
                onChange={(e) =>
                  setCurrentField((prev) => ({
                    ...prev,
                    label: e.target.value,
                    name: e.target.value
                      .toLowerCase()
                      .replace(/\s+/g, "_"),
                  }))
                }
              />

            </div>

            <p className="text-sm font-medium">Field Type</p>
            {/* Type */}
            <Select
              value={currentField.type}
              onValueChange={(value: FieldType) => {
                setCurrentField((prev) => ({
                  ...prev,
                  type: value,
                  options: OPTION_TYPES.includes(value) ? [""] : [],
                }));
              }}
            >
              <SelectTrigger>
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="TEXT">Text</SelectItem>
                <SelectItem value="EMAIL">Email</SelectItem>
                <SelectItem value="NUMBER">Number</SelectItem>
                <SelectItem value="TEXTAREA">Textarea</SelectItem>
                <SelectItem value="CHECKBOX">Checkbox</SelectItem>
                <SelectItem value="RADIO">Radio</SelectItem>
              </SelectContent>
            </Select>

            {/* Placeholder */}
            {!OPTION_TYPES.includes(currentField.type) && (
              <div className="space-y-1">
                <p className="text-sm font-medium">Placeholder</p>
                <Input
                  placeholder="Enter value..."
                  value={currentField.placeholder}
                  onChange={(e) =>
                    setCurrentField((prev) => ({
                      ...prev,
                      placeholder: e.target.value,
                    }))
                  }
                />

              </div>
            )}

            <p className="text-sm font-medium">Help Text (Optional)</p>
            <Input
              placeholder="Provide Help Text"
              value={currentField.helpText}
              onChange={(e) =>
                setCurrentField((prev) => ({
                  ...prev,
                  helpText: e.target.value
                }))
              }
            />

            {/* Options */}
            {OPTION_TYPES.includes(currentField.type) && (
              <div className="space-y-2">
                <p className="text-sm font-medium">Options</p>

                {currentField.options.map((opt, index) => (
                  <Input
                    key={index}
                    placeholder={`Option ${index + 1}`}
                    value={opt}
                    onChange={(e) => {
                      const newOptions = [...currentField.options];
                      newOptions[index] = e.target.value;
                      setCurrentField((prev) => ({
                        ...prev,
                        options: newOptions,
                      }));
                    }}
                  />
                ))}

                <Button
                  type="button"
                  variant="outline"
                  onClick={() =>
                    setCurrentField((prev) => ({
                      ...prev,
                      options: [...prev.options, ""],
                    }))
                  }
                >
                  Add Option
                </Button>
              </div>
            )}

            {/* Required */}
            <div className="flex items-center space-x-2">
              <Checkbox
                checked={currentField.isRequired}
                onCheckedChange={(checked) =>
                  setCurrentField((prev) => ({
                    ...prev,
                    isRequired: !!checked,
                  }))
                }
              />
              <span className="text-sm">Required</span>
            </div>
          </CardContent>
        </Card>

        {/* Save */}
        <Button className="w-full" onClick={handleSave} disabled={mutation.isPending}>
          {mutation.isPending ? <Spinner /> : "Save Field"}
        </Button>
        <Button onClick={() => { setCurrentField(initialField) }}>Clear</Button>
      </DialogContent>
    </Dialog>
  );
}
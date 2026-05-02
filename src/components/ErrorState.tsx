"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaExclamationTriangle } from "react-icons/fa";

type Props = {
  message?: string;
  onRetry?: () => void;
};

export default function ErrorState({
  message = "Something went wrong",
  onRetry,
}: Props) {
  return (
    <div className="flex items-center justify-center min-h-[60vh] px-4">
      <Card className="w-full max-w-md text-center border-red-500/20">
        <CardContent className="py-10 space-y-4">
          
          {/* Icon */}
          <div className="flex justify-center">
            <FaExclamationTriangle className="text-red-500 text-3xl" />
          </div>

          {/* Title */}
          <h2 className="text-lg font-semibold text-red-500">
            Error
          </h2>

          {/* Message */}
          <p className="text-sm text-muted-foreground">
            {message}
          </p>

          {/* Retry Button (optional) */}
          {onRetry && (
            <Button
              onClick={onRetry}
              variant="outline"
              className="mt-2"
            >
              Try Again
            </Button>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
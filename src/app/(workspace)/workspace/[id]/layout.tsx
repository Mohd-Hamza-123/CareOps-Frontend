"use client";

import { usePathname, useParams } from "next/navigation";



export default function OnboardingLayout({
    children,
}: {
    children: React.ReactNode;
}) {

    const params = useParams()
    const pathname = usePathname();
    // console.log(pathname)
    const { id: workspaceId } = params;
    const steps = [
        { name: "Communication", path: `/workspace/${workspaceId}/setup-communication` },
        { name: "Contact Form", path: `/workspace/${workspaceId}/setup-forms` },
        { name: "Bookings", path: `/workspace/${workspaceId}/bookings` },
        { name: "Setup Inventory", path: `/workspace/${workspaceId}/setup-inventory` },
        { name: "Invite Staff", path: `/workspace/${workspaceId}/invite-staff` },
        { name: "Activate", path: `/workspace/${workspaceId}/activate` },
    ];

    const currentStepIndex = steps.findIndex((step) =>
        pathname.startsWith(step.path)
    );

    return (
        <div className="min-h-screen bg-gradient-to-br from-background via-muted/30 to-background">
            {/* TOP BAR */}
            <div className="max-w-4xl mx-auto px-6 pt-8">
                <div className="flex justify-between text-sm mb-3">
                    <p className="font-medium">
                        Step {currentStepIndex + 1} of {steps.length}
                    </p>
                    <p className="text-muted-foreground">
                        {steps[currentStepIndex]?.name}
                    </p>
                </div>

                {/* STEP PILLS  */}
                <div className="flex gap-2">
                    {steps.map((_, i) => (
                        <div
                            key={i}
                            className={`h-2 flex-1 rounded-full transition-all duration-300 ${i <= currentStepIndex
                                ? "bg-primary"
                                : "bg-muted"
                                }`}
                        />
                    ))}
                </div>
            </div>

            {/* CONTENT */}
            <div className="flex items-center justify-center px-4 py-12">
                <div className="relative w-full flex justify-center">
                    <div className="w-full max-w-3xl">
                        {children}
                    </div>
                </div>
            </div>
        </div>
    );
}
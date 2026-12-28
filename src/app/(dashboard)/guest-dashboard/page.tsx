"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { FiCalendar, FiInbox, FiAlertCircle, FiFileText } from "react-icons/fi";

export default function DashboardPage() {

    // Shared Demo Account with Pre-seeded Demo Data

    return (
        <div className="p-6 space-y-6">
            {/* HEADER */}
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-bold">Guest Dashboard</h1>
                    <p className="text-muted-foreground text-sm">
                        Here’s what’s happening in your business today
                    </p>
                </div>

                <Link href="/bookings">
                    <Button>View Bookings</Button>
                </Link>
            </div>

            {/* OVERVIEW CARDS */}
            <div className="grid md:grid-cols-4 gap-4">
                <StatCard title="Today's Bookings" value="12" icon={<FiCalendar />} />
                <StatCard title="New Leads" value="8" icon={<FiInbox />} />
                <StatCard title="Pending Forms" value="5" icon={<FiFileText />} />
                <StatCard title="Alerts" value="3" icon={<FiAlertCircle />} />
            </div>

            {/* MAIN GRID */}
            <div className="grid md:grid-cols-2 gap-6">
                {/* BOOKINGS */}
                <Card>
                    <CardContent className="p-5 space-y-3">
                        <h2 className="font-semibold">Booking Overview</h2>
                        <p className="text-sm text-muted-foreground">
                            Today: 12 bookings
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Upcoming: 28 bookings
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Completed: 40 | No-show: 3
                        </p>

                        <Link href="/bookings">
                            <Button size="sm">Manage Bookings</Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* INBOX */}
                <Card>
                    <CardContent className="p-5 space-y-3">
                        <h2 className="font-semibold">Leads & Conversations</h2>
                        <p className="text-sm text-muted-foreground">
                            New inquiries: 8
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Ongoing: 14
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Unanswered: 3
                        </p>

                        <Link href="/inbox">
                            <Button size="sm">Open Inbox</Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* FORMS */}
                <Card>
                    <CardContent className="p-5 space-y-3">
                        <h2 className="font-semibold">Forms Status</h2>
                        <p className="text-sm text-muted-foreground">
                            Pending: 5
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Overdue: 2
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Completed: 20
                        </p>

                        <Link href="/forms">
                            <Button size="sm">View Forms</Button>
                        </Link>
                    </CardContent>
                </Card>

                {/* INVENTORY */}
                <Card>
                    <CardContent className="p-5 space-y-3">
                        <h2 className="font-semibold">Inventory Alerts</h2>
                        <p className="text-sm text-muted-foreground">
                            Low stock items: 2
                        </p>
                        <p className="text-sm text-muted-foreground">
                            Critical alerts: 1
                        </p>

                        <Link href="/inventory">
                            <Button size="sm">Check Inventory</Button>
                        </Link>
                    </CardContent>
                </Card>
            </div>

            {/* ALERTS */}
            <Card>
                <CardContent className="p-5 space-y-3">
                    <h2 className="font-semibold">Critical Alerts</h2>

                    <AlertItem text="3 messages are unanswered" link="/inbox" />
                    <AlertItem text="2 forms are overdue" link="/forms" />
                    <AlertItem text="Inventory running low for 1 item" link="/inventory" />
                </CardContent>
            </Card>
        </div>
    );
}

/* ================= COMPONENTS ================= */

function StatCard({
    title,
    value,
    icon,
}: {
    title: string;
    value: string;
    icon: React.ReactNode;
}) {
    return (
        <Card>
            <CardContent className="p-4 flex justify-between items-center">
                <div>
                    <p className="text-sm text-muted-foreground">{title}</p>
                    <h2 className="text-xl font-bold">{value}</h2>
                </div>
                <div className="text-2xl text-primary">{icon}</div>
            </CardContent>
        </Card>
    );
}

function AlertItem({ text, link }: { text: string; link: string }) {
    return (
        <div className="flex justify-between items-center border-b pb-2">
            <p className="text-sm">{text}</p>
            <Link href={link}>
                <Button size="sm" variant="outline">
                    View
                </Button>
            </Link>
        </div>
    );
}
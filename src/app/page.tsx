"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import {
  FiInbox,
  FiCalendar,
  FiMessageSquare,
  FiDatabase,
  FiBarChart2,
} from "react-icons/fi";
import Link from "next/link";

export default function HomePage() {
  return (
    <>
      <header>
        <Navbar />
      </header>
      <div className="min-h-screen bg-background text-foreground">
        {/* HERO */}
        <section className="py-20 px-6 text-center max-w-5xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-bold leading-tight">
            Run Your Entire Business <br />
            <span className="text-primary">From One Platform</span>
          </h1>

          <p className="mt-6 text-lg text-muted-foreground">
            Manage leads, bookings, communication, forms, and inventory — all in one place.
            No more tool chaos.
          </p>

          <div className="mt-8 flex justify-center gap-4">
            <Link href="/onboarding">
              <Button size="lg">Get Started</Button>
            </Link>

            <Link href="/dashboard">
              <Button variant="outline" size="lg">
                View Dashboard
              </Button>
            </Link>
          </div>
        </section>

        {/* FEATURES */}
        <section className="py-16 px-6 bg-muted/40">
          <div className="max-w-6xl mx-auto grid md:grid-cols-3 gap-6">
            <FeatureCard
              icon={<FiInbox />}
              title="Unified Inbox"
              desc="Manage all customer conversations (Email + SMS) in one place."
            />

            <FeatureCard
              icon={<FiCalendar />}
              title="Smart Bookings"
              desc="Let customers book services with automated confirmations & reminders."
            />

            <FeatureCard
              icon={<FiMessageSquare />}
              title="Automated Messaging"
              desc="Send welcome messages, reminders, and follow-ups automatically."
            />

            <FeatureCard
              icon={<FiDatabase />}
              title="Forms & Data"
              desc="Collect forms after booking and track completion status easily."
            />

            <FeatureCard
              icon={<FiBarChart2 />}
              title="Real-time Dashboard"
              desc="See bookings, leads, alerts, and performance in one place."
            />

            <FeatureCard
              icon={<FiDatabase />}
              title="Inventory Tracking"
              desc="Track resources and get alerts when stock is low."
            />
          </div>
        </section>

        {/* HOW IT WORKS */}
        <section className="py-20 px-6 text-center max-w-5xl mx-auto">
          <h2 className="text-3xl font-semibold">How It Works</h2>

          <div className="mt-10 grid md:grid-cols-3 gap-8 text-left">
            <Step
              number="1"
              title="Set Up Workspace"
              desc="Configure your business, services, availability, and communication."
            />

            <Step
              number="2"
              title="Get Customers"
              desc="Receive inquiries or bookings via forms and booking pages."
            />

            <Step
              number="3"
              title="Operate Smoothly"
              desc="Manage bookings, conversations, forms, and inventory from one dashboard."
            />
          </div>
        </section>

        {/* CTA */}
        <section className="py-20 px-6 text-center bg-primary text-primary-foreground">
          <h2 className="text-3xl font-semibold">
            Ready to Simplify Your Operations?
          </h2>

          <p className="mt-4">
            Start your workspace and take full control of your business.
          </p>

          <Link href="/onboarding">
            <Button className="mt-6 bg-white text-black hover:bg-gray-200">
              Create Workspace
            </Button>
          </Link>
        </section>
      </div>
    </>

  );
}

/* ================= COMPONENTS ================= */

function FeatureCard({
  icon,
  title,
  desc,
}: {
  icon: React.ReactNode;
  title: string;
  desc: string;
}) {
  return (
    <Card className="p-4 hover:shadow-lg transition">
      <CardContent className="flex flex-col gap-3">
        <div className="text-2xl text-primary">{icon}</div>
        <h3 className="font-semibold text-lg">{title}</h3>
        <p className="text-sm text-muted-foreground">{desc}</p>
      </CardContent>
    </Card>
  );
}

function Step({
  number,
  title,
  desc,
}: {
  number: string;
  title: string;
  desc: string;
}) {
  return (
    <div>
      <div className="text-primary font-bold text-xl">{number}</div>
      <h3 className="mt-2 font-semibold">{title}</h3>
      <p className="text-sm text-muted-foreground mt-1">{desc}</p>
    </div>
  );
}

const navLinks = [
  { name: "Features", href: "#features" },
  { name: "Pricing", href: "#pricing" },
  { name: "About", href: "#about" },
  { name: "Contact", href: "#contact" },
];

export function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 w-full z-50 border-b bg-background/80 backdrop-blur">
      <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">

        {/* Logo */}
        <Link href="/" className="text-xl font-bold tracking-tight">
          CareOps
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-sm text-muted-foreground hover:text-foreground transition"
            >
              {link.name}
            </Link>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden md:flex items-center gap-3">
          <Button variant="ghost" asChild>
            <Link href="/login">Login</Link>
          </Button>
          <Button asChild>
            <Link href="/signup">Get Started</Link>
          </Button>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {open && (
        <div className="md:hidden px-6 pb-6 space-y-4 border-t bg-background">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="block text-sm text-muted-foreground hover:text-foreground"
              onClick={() => setOpen(false)}
            >
              {link.name}
            </Link>
          ))}

          <div className="flex flex-col gap-2 pt-4">
            <Button variant="ghost" asChild>
              <Link href="/login">Login</Link>
            </Button>
            <Button asChild>
              <Link href="/signup">Get Started</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}
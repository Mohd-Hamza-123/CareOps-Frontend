import { LoaderCircleIcon } from "lucide-react";

export default function Loading() {
    return (

        <section className="flex justify-center items-center gap-4 rounded-3xl border border-white/10 bg-[#111111] px-10 py-8 shadow-2xl h-dvh">

            {/* Spinner */}
            <div className="flex size-16 items-center justify-center rounded-full border border-white/10 bg-white/[0.03]">
                <LoaderCircleIcon className="size-8 animate-spin text-white" />
            </div>


        </section>

    );
}
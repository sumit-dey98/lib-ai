"use client";

import Image from "next/image";
import {useRouter} from "next/navigation";
import {Plus} from "lucide-react";
import {Button} from "@/components/ui/button";

const HeroSection = () => {
  const router = useRouter();

  return (
    <section className="wrapper pt-[112px] pb-10 lg:pb-14">
      <div
        className="rounded-[22px] border border-[rgba(33,42,59,0.08)] bg-[var(--bg-secondary)]/70 px-6 py-8 sm:px-8 sm:py-10 lg:px-12 lg:py-12">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1.1fr)_minmax(280px,0.95fr)_320px] lg:gap-8">
          <div className="max-w-xl">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.22em] text-(--text-secondary)">
              Your Library
            </p>
            <h1
              className="font-serif text-4xl font-semibold tracking-[-0.03em] text-(--text-primary) sm:text-5xl lg:text-6xl">
              Your Library
            </h1>
            <p className="mt-5 max-w-lg text-base leading-7 text-(--text-secondary) sm:text-lg">
              Upload a PDF, let Lib.Ai understand it, and start asking questions
              like you are speaking with the book itself.
            </p>
            <Button
              type="button"
              variant="default"
              size="lg"
              onClick={() => router.push("/books/new")}
              className="rounded-lg mt-4 cursor-pointer"
            >
              <Plus className="size-5"/>
              Add new book
            </Button>
          </div>

          <div className="flex items-center justify-center">
            <div className="relative w-full max-w-[420px]">
              <Image
                src="/hero-illustration.png"
                alt="Books, globe, lamp, and open book illustration"
                width={900}
                height={650}
                priority
                className="h-auto w-full object-contain"
              />
            </div>
          </div>

          <aside className="rounded-[22px] bg-white px-5 py-6 shadow sm:px-6 sm:py-7">
            <div className="space-y-6">
              <div className="flex items-start gap-4">
                <div
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] text-base font-semibold text-(--text-primary)">
                  1
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-(--text-primary)">
                    Upload PDF
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-(--text-secondary)">
                    Add your book file.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] text-base font-semibold text-(--text-primary)">
                  2
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-(--text-primary)">
                    AI Processing
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-(--text-secondary)">
                    We analyze the content.
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div
                  className="flex size-9 shrink-0 items-center justify-center rounded-full border border-[var(--border-medium)] text-base font-semibold text-(--text-primary)">
                  3
                </div>
                <div>
                  <h2 className="text-lg font-semibold text-(--text-primary)">
                    Voice Chat
                  </h2>
                  <p className="mt-1 text-sm leading-6 text-(--text-secondary)">
                    Discuss with AI.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default HeroSection;

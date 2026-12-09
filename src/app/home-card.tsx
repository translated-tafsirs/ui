"use client"
import * as React from "react"
import Link from "next/link"
import { Arches } from "@/components/tafsir/emblem"
import { Button } from "@/components/ui/button"
import { Field, Select } from "@/components/ui/field"

// The arch card from the whiteboard: Read and reflect, Surah, Language, Continue.
export function HomeCard() {
  return (
    <div className="motion-rise relative mt-14 w-full max-w-[480px] rounded-b-lg rounded-t-[240px] border border-ochre-fill bg-card px-9 pb-9 pt-20 shadow-[0_1px_0_rgba(0,0,0,0.04)]" style={{ animationDelay: "200ms" }}>
      <Arches className="absolute left-1/2 top-8 h-12 w-10 -translate-x-1/2" strokeWidth={3} />
      <div className="flex flex-col items-stretch gap-5">
        <h2 className="t-display-m text-center">Read and reflect</h2>
        <Field label="Surah"><Select defaultValue="1"><option value="1">1 · Al-Fatihah</option><option disabled>2 · Al-Baqarah (not translated yet)</option></Select></Field>
        <Field label="Language"><Select defaultValue="en"><option value="en">English</option><option value="bn">বাংলা · Bengali</option><option value="zh">中文 · Chinese</option></Select></Field>
        <Field label="Tafsir"><Select defaultValue="ik"><option value="ik">Ibn Kathir</option></Select></Field>
        <Button asChild className="w-full"><Link href="/surah">Continue</Link></Button>
      </div>
    </div>
  )
}

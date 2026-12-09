"use client"
import { useParams } from "next/navigation"
import { DetailView } from "./detail-view"
export function DetailLoader() { const { id } = useParams<{ id: string }>(); return <DetailView id={id} /> }

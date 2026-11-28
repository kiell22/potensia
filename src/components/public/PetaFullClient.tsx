"use client";
import dynamic from "next/dynamic";
import { type PotensiItem } from "@/lib/data/mock-data";

const PetaFullInner = dynamic(() => import("./PetaFullInner"), { ssr: false });

export default function PetaFullClient({ data }: { data: PotensiItem[] }) {
  return <PetaFullInner data={data} />;
}

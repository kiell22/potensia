import { getPotensiList } from "@/lib/data/potensi";
import { SEKTOR, DISTRIK } from "@/lib/data/mock-data";
import PeluangClient from "./PeluangClient";

export default async function PeluangPage() {
  const data = await getPotensiList();
  return <PeluangClient initialData={data} sektor={SEKTOR} distrik={DISTRIK} />;
}

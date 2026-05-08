import { Calculator } from "./_components/Calculator";
import { searchParamsToInput } from "@/lib/url-state";

export default async function Page({
  searchParams,
}: {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
}) {
  const params = await searchParams;
  const initial = searchParamsToInput(params);
  return <Calculator initial={initial} />;
}

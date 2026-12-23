import TurfEditor from "../../components/editor/turf-editor";

export const metadata = { title: "Edit turf" };

export default async function Page({
  params,
}: PageProps<"/dashboard/owner/turfs/[slug]/edit">) {
  const { slug } = await params;

  return <TurfEditor id={slug} />;
}

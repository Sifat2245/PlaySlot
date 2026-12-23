import SlotManager from "./components/slot-manager";

export const metadata = { title: "Manage slots" };

export default async function Page({
  params,
}: PageProps<"/dashboard/owner/turfs/[slug]">) {
  const { slug } = await params;

  return <SlotManager key={slug} id={slug} />;
}

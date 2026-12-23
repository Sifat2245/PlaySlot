import Registry from "../../admin/components/registry";
import "../../admin/admin.css";

export const metadata = { title: "Owner · Payments" };

export default function PaymentsPage() {
  return <Registry view="payments" scope="owner" />;
}

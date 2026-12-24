import { Suspense } from "react";
import PaymentResult from "../payment-result";

export default function Page() {
  return (
    <Suspense fallback={<p>Checking payment…</p>}>
      <PaymentResult cancelled />
    </Suspense>
  );
}

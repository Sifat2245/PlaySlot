import { Menu } from "@base-ui/react/menu";
import {
  Ellipsis,
  Eye,
  CreditCard,
  Download,
  RotateCcw,
  X,
} from "lucide-react";
import { isActiveHold, canRebook, hasReceipt, receiptUrl } from "@/lib/player";
import type { PlayerBooking, BookingAction } from "@/types/player";

export default function BookingMenu({
  booking: b,
  open,
}: {
  booking: PlayerBooking;
  open: (action?: BookingAction) => void;
}) {
  return (
    <Menu.Root>
      <Menu.Trigger className="dash-icon" aria-label={"Actions for " + b.id}>
        <Ellipsis size={20} />
      </Menu.Trigger>
      <Menu.Portal>
        <Menu.Positioner align="end" sideOffset={5} className="z-50">
          <Menu.Popup className="booking-menu">
            <Menu.Item onClick={() => open()}>
              <Eye />
              View details
            </Menu.Item>
            {isActiveHold(b) && (
              <Menu.Item onClick={() => open("pay")}>
                <CreditCard />
                {b.payment === "Failed" ? "Retry payment" : "Pay now"}
              </Menu.Item>
            )}
            {canRebook(b) && (
              <Menu.LinkItem href={"/turfs/" + b.slug + "#slots"}>
                <RotateCcw />
                Book again
              </Menu.LinkItem>
            )}
            {hasReceipt(b) && (
              <Menu.LinkItem href={receiptUrl(b.transactionId)} download>
                <Download />
                Download receipt
              </Menu.LinkItem>
            )}
            {isActiveHold(b) && (
              <Menu.Item
                className="text-red-700"
                onClick={() => open("cancel")}
              >
                <X />
                Release hold
              </Menu.Item>
            )}
          </Menu.Popup>
        </Menu.Positioner>
      </Menu.Portal>
    </Menu.Root>
  );
}

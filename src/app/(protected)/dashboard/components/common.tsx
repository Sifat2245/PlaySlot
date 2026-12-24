import Image from "next/image";
import type { PlayerBooking } from "@/types/player";
import { Download, Navigation } from "lucide-react";
import { bookingLabel, directions, receiptUrl } from "@/lib/player";

export function Badge({ value }: { value: string }) {
  return (
    <span className="dash-badge" data-status={value}>
      {bookingLabel(value)}
    </span>
  );
}

export function Venue({ b }: { b: PlayerBooking }) {
  return (
    <span className="row-venue">
      <Image unoptimized src={b.image} width={48} height={40} alt="" />
      <span>{b.venue}</span>
    </span>
  );
}

export function Receipt({
  b,
  compact = false,
}: {
  b: PlayerBooking;
  compact?: boolean;
}) {
  return (
    <a
      className={compact ? "dash-icon" : "dash-button secondary"}
      href={receiptUrl(b)}
      download
      aria-label={`Download receipt for ${b.transactionId}`}
      title="Download PDF receipt"
    >
      <Download size={17} />
      {!compact && "Download receipt"}
    </a>
  );
}

export function Directions({ b }: { b: PlayerBooking }) {
  return (
    <a
      className="dash-button secondary"
      href={directions(b)}
      target="_blank"
      rel="noopener noreferrer"
    >
      <Navigation size={16} />
      Get directions
    </a>
  );
}

export function LoadState({
  failed,
  retry,
}: {
  failed: boolean;
  retry: () => void;
}) {
  return (
    <div className="dash-empty" role="status">
      {failed ? (
        <>
          <p>Couldn’t load this data.</p>
          <button className="dash-button" onClick={retry}>
            Try again
          </button>
        </>
      ) : (
        "Loading…"
      )}
    </div>
  );
}

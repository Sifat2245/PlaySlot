import { useSession } from "@/hooks/api/auth";
import { useBookingHold } from "@/hooks/api/player/bookings";
import { authError } from "@/services/auth.service";
import type { TurfProps } from "@/types/turfs";
import ActiveHold from "./active-hold";
import SlotPicker from "./slot-picker";

export default function PlayerBooking({
  turf,
  hasSession,
}: TurfProps & { hasSession: boolean }) {
  const session = useSession({ enabled: hasSession });
  const user = session.data;
  const player = user?.role === "PLAYER" ? user : undefined;
  const { hold, create, release, refresh } = useBookingHold(
    turf.id,
    turf.slug,
    player?.id,
  );

  if (session.isLoading || (player && hold.isPending))
    return (
      <p className="p-5" role="status">
        Checking your booking…
      </p>
    );

  if (session.isError || (player && hold.isError))
    return (
      <button
        className="p-5 underline"
        onClick={() => (session.isError ? session.refetch() : hold.refetch())}
      >
        Couldn’t check your booking. Try again
      </button>
    );

  const booking = hold.data;
  if (player && booking)
    return (
      <>
        <ActiveHold
          booking={booking}
          release={() => release.mutate(booking.id)}
          busy={release.isPending}
          expire={refresh}
        />
        {release.error && (
          <p className="p-4 text-red-700" role="alert">
            {authError(release.error)}
          </p>
        )}
      </>
    );

  return <SlotPicker turf={turf} user={user} create={create} />;
}

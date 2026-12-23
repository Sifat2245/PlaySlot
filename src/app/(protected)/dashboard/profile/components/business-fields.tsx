import type { UseFormRegister } from "react-hook-form";
import type { PlayerProfile } from "@/types/player";

export default function BusinessFields({
  register,
  children,
}: {
  register: UseFormRegister<PlayerProfile>;
  children: React.ReactNode;
}) {
  return (
    <fieldset className="business-fields">
      <legend className="pr-3">Business information</legend>
      {children}
      <label>
        Business name
        <input required maxLength={90} {...register("business")} />
      </label>
      <label>
        Business contact number
        <input
          type="tel"
          required
          maxLength={25}
          {...register("businessPhone")}
        />
      </label>
      <label>
        Business address
        <input required maxLength={180} {...register("businessAddress")} />
      </label>
    </fieldset>
  );
}

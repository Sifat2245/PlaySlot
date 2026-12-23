export default function PlayerFields({ slotKey }: { slotKey: string }) {
  return (
    <>
      {" "}
      <label>
        Player name
        <input
          required
          name="name"
          autoComplete="off"
          maxLength={70}
          placeholder="Full name"
        />
      </label>
      <label>
        Phone number
        <input
          required
          name="phone"
          type="tel"
          autoComplete="off"
          minLength={7}
          maxLength={25}
          placeholder="01XXXXXXXXX"
        />
      </label>
      <label className="span-full">
        Payment
        <select key={slotKey} name="payment">
          <option value="unpaid">Pay at venue</option>
          <option value="cash">Paid in cash</option>
          <option value="paid">Other offline payment received</option>
        </select>
      </label>
      <p className="span-full dash-help">
        This confirms the booking immediately. No online payment will be taken.
      </p>
    </>
  );
}

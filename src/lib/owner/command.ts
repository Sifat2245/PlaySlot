import type { Command } from "@/types/owner";
import { isDate } from "../date-time";
import { isTime, parseHours, parseVenue, positive, text } from "./venue-input";

function slotKey(key: unknown) {
  if (
    typeof key !== "string" ||
    key[10] !== "T" ||
    !isDate(key.slice(0, 10)) ||
    !isTime(key.slice(11))
  )
    throw Error("Invalid slot date or time.");

  return key;
}

export function parseCommand(input: unknown): Command {
  if (!input || typeof input !== "object") throw Error("Missing request.");

  const body = input as Record<string, unknown>;
  const { action } = body;

  if (action === "save") {
    const id = body.id === undefined ? undefined : text(body.id);

    return { action, id, values: parseVenue(body.values) };
  }

  const id = text(body.id);

  switch (action) {
    case "book": {
      const phone = text(body.phone, 25);

      if (
        !/^\+?[0-9 ()-]+$/.test(phone) ||
        !/^\d{7,15}$/.test(phone.replace(/\D/g, ""))
      )
        throw Error("Enter a valid player phone number.");

      if (typeof body.paid !== "boolean")
        throw Error("Choose a payment status.");

      return {
        action,
        id,
        key: slotKey(body.key),
        name: text(body.name, 70),
        phone,
        paid: body.paid,
        cash: body.cash === true,
        duration: positive(body.duration, 1440),
        price: positive(body.price, 24000000),
      };
    }
    case "record-payment":
      return { action, id, cash: body.cash === true };
    case "request-deactivation":
    case "delete":
    case "approve":
    case "complete":
      return { action, id };
    case "reject":
      return { action, id, reason: text(body.reason) };
    case "generate":
      return { action, id, ...parseHours(body) };
    case "create":
    case "edit":
      return {
        action,
        id,
        key: slotKey(body.key),
        price: positive(body.price, 24000000),
      };
    case "remove":
    case "unblock":
      return { action, id, key: slotKey(body.key) };
    case "block":
      if (
        !Array.isArray(body.keys) ||
        !body.keys.length ||
        body.keys.length > 7 * 24 * 60
      )
        throw Error("Choose slots to block.");
      return {
        action,
        id,
        keys: body.keys.map(slotKey),
        reason: text(body.reason),
      };
    default:
      throw Error("Unknown action.");
  }
}

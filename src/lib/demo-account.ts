type SessionAction =
  | { action: "login"; role: "owner" | "admin" | "player" }
  | { action: "logout" }
  | { action: "delete"; role: "owner" | "player" };
export async function demoAccount(command: SessionAction) {
  const response = await fetch("/api/demo", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(command),
  });
  if (!response.ok)
    throw Error("Couldn’t update this demo session. Please try again.");
  if (command.action === "delete")
    localStorage.removeItem("playslot-demo-" + command.role);
  if (command.action === "login") {
    sessionStorage.setItem("dashboard-role", command.role);
    window.location.replace(
      command.role === "admin"
        ? "/dashboard/admin/turfs"
        : "/dashboard/" + command.role,
    );
  } else {
    sessionStorage.removeItem("dashboard-role");
    window.location.replace("/login");
  }
}

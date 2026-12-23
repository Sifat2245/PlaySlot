import axios from "axios";

const backend =
  process.env.NEXT_PUBLIC_BACKEND_URL ??
  (process.env.NODE_ENV === "production"
    ? "https://ps.sifatbuilds.dev"
    : "http://localhost:5000");

// Browser requests use the Next.js rewrite so the session cookie stays on this origin.
const axiosPublic = axios.create({
  baseURL:
    typeof window === "undefined"
      ? new URL("/api/v1", backend).href
      : "/backend/api/v1",
  timeout: 15000,
  headers: { Accept: "application/json" },
});

export default axiosPublic;

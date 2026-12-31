/** @jsxImportSource @/lib/wording */
"use client";

import { useEffect, useState } from "react";
import { Calendar } from "@/components/Calendar";

export function MyBooking() {
  const [bookingToken, setBookingToken] = useState(null);
  useEffect(() => setBookingToken(new URLSearchParams(location.search).get("t") ?? ""), []);
  return bookingToken === null ? null : <Calendar token={bookingToken || undefined} />;
}

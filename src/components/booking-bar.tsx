"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CalendarDays, Users } from "lucide-react";
import { ROOMS } from "@/lib/data";

const today = (offset = 0) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export function BookingBar() {
  const router = useRouter();
  const [checkIn, setCheckIn] = useState(today(1));
  const [checkOut, setCheckOut] = useState(today(3));
  const [guests, setGuests] = useState("2");
  const [rooms, setRooms] = useState("1");
  const [room, setRoom] = useState("any");
  const [error, setError] = useState("");

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    if (checkOut <= checkIn) {
      setError("Check-out must be after check-in.");
      return;
    }
    setError("");
    const params = new URLSearchParams({ checkIn, checkOut, guests, rooms, room });
    router.push(`/reservations?${params.toString()}`);
  };

  const control =
    "w-full appearance-none border-b border-ink/25 bg-transparent py-3 pr-6 text-[15px] text-ink transition-colors focus:border-gold focus:outline-none";

  return (
    <form
      onSubmit={submit}
      aria-label="Check availability"
      className="grid gap-x-8 gap-y-6 border-y border-ink/15 py-7 md:grid-cols-2 lg:grid-cols-4 xl:grid-cols-[repeat(4,minmax(0,1fr))_auto]"
    >
      <label className="block">
        <span className="label flex items-center gap-2 text-ink/50">
          <CalendarDays size={13} strokeWidth={1.5} /> Check-in
        </span>
        <input
          type="date"
          value={checkIn}
          min={today()}
          onChange={(event) => setCheckIn(event.target.value)}
          className={control}
          required
        />
      </label>

      <label className="block">
        <span className="label flex items-center gap-2 text-ink/50">Check-out</span>
        <input
          type="date"
          value={checkOut}
          min={checkIn}
          onChange={(event) => setCheckOut(event.target.value)}
          className={control}
          required
        />
      </label>

      <label className="block">
        <span className="label flex items-center gap-2 text-ink/50">
          <Users size={13} strokeWidth={1.5} /> Guests
        </span>
        <select value={guests} onChange={(event) => setGuests(event.target.value)} className={control}>
          {["1", "2", "3", "4"].map((value) => (
            <option key={value} value={value}>
              {value} {value === "1" ? "guest" : "guests"}
            </option>
          ))}
        </select>
      </label>

      <label className="block">
        <span className="label flex items-center gap-2 text-ink/50">Rooms & category</span>
        <select value={room} onChange={(event) => setRoom(event.target.value)} className={control}>
          <option value="any">Any available room</option>
          {ROOMS.map((item) => (
            <option key={item.slug} value={item.slug}>
              {item.name}
            </option>
          ))}
        </select>
        <input type="hidden" name="rooms" value={rooms} />
      </label>

      <div className="flex flex-col justify-end gap-2">
        <button
          type="submit"
          className="label h-[50px] bg-ink px-8 text-ivory transition-colors duration-300 hover:bg-gold hover:text-ink"
        >
          Check availability
        </button>
        <p className={`label text-right ${error ? "text-[#9a3b25]" : "text-ink/40"}`} role={error ? "alert" : undefined}>
          {error || `${rooms} room${rooms === "1" ? "" : "s"} · from ₦185,000`}
        </p>
      </div>
    </form>
  );
}

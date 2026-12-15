import type { Session } from "../data/movies";

const SHOWTIMES = [
  { time: "14:30", format: "STANDARD", price: 28 },
  { time: "17:00", format: "IMAX LASER", price: 42 },
  { time: "20:00", format: "STANDARD", price: 28 },
];

export function todateString(date: Date) {
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

export function generateSessions(movieId: number): Session[] {
  return [0, 1, 2].map((dayOffset) => {
    const date = new Date();
    date.setDate(date.getDate() + dayOffset);
    const sessionId = movieId * 10 + dayOffset;

    return {
      id: sessionId,
      date: todateString(date),
      times: SHOWTIMES.map((showtime, index) => ({
        ...showtime,
        id: sessionId * 10 + index,
      })),
    };
  });
}

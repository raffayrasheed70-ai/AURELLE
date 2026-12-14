/**
 * Data access layer. Every read and write in the app goes through this file.
 * It currently uses sample data in localStorage. To connect a real backend,
 * replace each function body with a fetch() call that returns the same shape.
 * No payment or real reservation is made anywhere in this demo.
 */
import { ROOMS, getRoom } from '../data/rooms';
import { OFFERS } from '../data/content';
import { read, write } from './storage';
import { addDays, nightsBetween, todayISO } from './dates';

const KEY = 'aurelle.v1';
const wait = (ms = 350) => new Promise((r) => setTimeout(r, ms));
export const TAX_RATE = 0.12;

function seed() {
  const names = ['Elena Marsh', 'Tomas Ferreira', 'Priya Nair', 'Jonas Weber', 'Amara Okafor', 'Kenji Sato', 'Sofia Ricci', 'Omar Haddad', 'Clara Dubois', 'Liam Novak', 'Mei Lin', 'Diego Alvarez'];
  const t = todayISO();
  const offsets = [-40, -26, -12, -3, -1, -2, 0, 1, 3, 6, 11, 18];
  const bookings = names.map((name, i) => {
    const room = ROOMS[i % ROOMS.length];
    const checkIn = addDays(t, offsets[i]);
    const nights = 2 + (i % 4);
    const checkOut = addDays(checkIn, nights);
    const status = checkOut <= t ? 'Checked out' : checkIn <= t ? 'Checked in' : i % 3 === 0 ? 'Pending' : 'Confirmed';
    return {
      ref: `AU-${10234 + i * 37}`, name, email: `${name.split(' ')[0].toLowerCase()}@example.com`, phone: '+1 555 0100',
      room: room.slug, checkIn, checkOut, adults: 1 + (i % 2), children: i % 5 === 0 ? 1 : 0,
      total: Math.round(room.price * nights * (1 + TAX_RATE)), status, requests: '', createdAt: addDays(t, offsets[i] - 9),
    };
  });
  return { bookings, roomState: Object.fromEntries(ROOMS.map((r) => [r.slug, { price: r.price, open: true }])) };
}

const load = () => {
  const d = read(KEY, null);
  if (d) return d;
  const s = seed();
  write(KEY, s);
  return s;
};
let db = load();
const save = () => write(KEY, db);

export const rateFor = (slug) => db.roomState[slug]?.price ?? getRoom(slug)?.price ?? 0;

export function availableUnits(slug, checkIn, checkOut) {
  const room = getRoom(slug);
  if (!room || !db.roomState[slug]?.open) return 0;
  const taken = db.bookings.filter(
    (b) => b.room === slug && b.status !== 'Cancelled' && b.status !== 'Checked out' && b.checkIn < checkOut && b.checkOut > checkIn,
  ).length;
  return Math.max(0, room.inventory - taken);
}

export function quote({ room, checkIn, checkOut, offer }) {
  const nights = nightsBetween(checkIn, checkOut);
  const rate = rateFor(room);
  const subtotal = rate * nights;
  const o = OFFERS.find((x) => x.id === offer);
  const discount = o && nights >= o.minNights ? Math.round(subtotal * o.discount) : 0;
  const tax = Math.round((subtotal - discount) * TAX_RATE);
  return { nights, rate, subtotal, discount, tax, total: subtotal - discount + tax, offer: o };
}

export async function createBooking(data) {
  await wait(800);
  if (availableUnits(data.room, data.checkIn, data.checkOut) < 1) throw new Error('This room is no longer available for those dates. Choose other dates or another room.');
  const booking = {
    ...data, ref: `AU-${Math.floor(20000 + Math.random() * 79999)}`,
    total: quote(data).total, status: 'Pending', createdAt: todayISO(),
  };
  db.bookings = [booking, ...db.bookings];
  save();
  return booking;
}

export const getBooking = (ref) => db.bookings.find((b) => b.ref === ref);
export const listBookings = () => [...db.bookings].sort((a, b) => b.createdAt.localeCompare(a.createdAt));
export const roomState = () => db.roomState;
export function updateBooking(ref, patch) { db.bookings = db.bookings.map((b) => (b.ref === ref ? { ...b, ...patch } : b)); save(); }
export function deleteBooking(ref) { db.bookings = db.bookings.filter((b) => b.ref !== ref); save(); }
export function updateRoom(slug, patch) { db.roomState = { ...db.roomState, [slug]: { ...db.roomState[slug], ...patch } }; save(); }
export function resetDemo() { db = seed(); save(); }

export async function sendMessage() { await wait(700); return { ok: true }; }
export async function subscribe() { await wait(600); return { ok: true }; }

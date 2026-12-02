import type { ActionHandler } from "skeleto";
import { reservationStageOf, type ReservationStage } from "../entity/reservation.js";
import type { ReservationGateway } from "../gateway/reservation_gateway.js";

export type CancelReservationRequest = { readonly reservationId: string; readonly now: string };
export type CancelReservationResponse = { readonly reservationId: string; readonly stage: ReservationStage };
export type CancelReservation = ActionHandler<CancelReservationRequest, CancelReservationResponse>;

/**
 * Anggota membatalkan reservasi
 *
 * Berlaku selama masih menunggu atau siap diambil.
 *
 * @UseCase {"actor": "Anggota", "risk": true, "transitions": [{"state": "ReservationStage", "from": ["Waiting", "Ready"], "to": "Cancelled"}]}
 */
export function implCancelReservation(reservations: ReservationGateway): CancelReservation {
  return async (ctx, { reservationId, now: nowText }) => {
    const now = new Date(nowText);
    const reservation = await reservations.findReservation(reservationId);
    const stage = reservation === undefined ? undefined : reservationStageOf(reservation, now);
    if (reservation === undefined || (stage !== "Waiting" && stage !== "Ready")) throw new Error(`reservation ${reservationId} cannot be cancelled`);
    const cancelled = { ...reservation, closedAt: now, closedAs: "Cancelled" as const };
    await reservations.saveReservation(cancelled);
    return { reservationId, stage: reservationStageOf(cancelled, now) };
  };
}

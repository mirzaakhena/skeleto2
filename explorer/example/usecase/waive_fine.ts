import type { ActionHandler } from "skeleto";
import { fineStatusOf, type FineStatus } from "../entity/fine.js";
import type { FineGateway } from "../gateway/fine_gateway.js";

export type WaiveFineRequest = { readonly fineId: string; readonly now: string };
export type WaiveFineResponse = { readonly fineId: string; readonly status: FineStatus };
export type WaiveFine = ActionHandler<WaiveFineRequest, WaiveFineResponse>;

/**
 * Pustakawan membebaskan denda
 *
 * Tagihan dihapus tanpa pembayaran.
 *
 * @UseCase {"actor": "Pustakawan", "risk": true, "transitions": [{"state": "FineStatus", "from": "Unpaid", "to": "Waived"}]}
 */
export function implWaiveFine(fines: FineGateway): WaiveFine {
  return async (ctx, { fineId, now: nowText }) => {
    const now = new Date(nowText);
    const fine = await fines.findFine(fineId);
    if (fine === undefined || fineStatusOf(fine) !== "Unpaid") throw new Error(`fine ${fineId} cannot be waived`);
    const waived = { ...fine, waivedAt: now };
    await fines.saveFine(waived);
    return { fineId, status: fineStatusOf(waived) };
  };
}

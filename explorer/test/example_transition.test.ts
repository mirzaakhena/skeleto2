import { dirname, join } from "node:path";
import { test } from "node:test";
import { fileURLToPath } from "node:url";
import { assertTransition } from "skeleto-explorer/transition";
import { bookAvailabilityOf } from "../example/entity/book.js";
import { fineStatusOf, type Fine } from "../example/entity/fine.js";
import { loanStageOf, type Loan } from "../example/entity/loan.js";
import { reservationStageOf, type Reservation } from "../example/entity/reservation.js";
import { implFineGateway } from "../example/gateway/fine_gateway.js";
import { implLoanGateway } from "../example/gateway/loan_gateway.js";
import { implReservationGateway } from "../example/gateway/reservation_gateway.js";
import { implCancelReservation } from "../example/usecase/cancel_reservation.js";
import { implPayFine } from "../example/usecase/pay_fine.js";
import { implReturnBook } from "../example/usecase/return_book.js";

// The library example is only read in production; here its use cases run on its own in-memory gateways, and every risky one
// (`"risk": true`) proves that the move it makes is the move its marker writes. `skeleto-explorer build` reads what these tests record.
const root = join(dirname(fileURLToPath(import.meta.url)), "..", "example");
const day = 24 * 3600 * 1000;
const now = new Date("2026-12-10T09:00:00Z");

const loan = (id: string, dueInDays: number): Loan => ({ id, bookId: "B1", memberId: "M1", requestedAt: new Date(now.getTime() - 20 * day), approvedAt: new Date(now.getTime() - 10 * day), dueAt: new Date(now.getTime() + dueInDays * day) });
const fine = (id: string, extra: Partial<Fine> = {}): Fine => ({ id, loanId: "L1", memberId: "M1", amount: 5000, issuedAt: now, ...extra });
const reservation = (id: string, extra: Partial<Reservation> = {}): Reservation => ({ id, bookId: "B1", memberId: "M1", requestedAt: new Date(now.getTime() - day), ...extra });

for (const [name, dueInDays] of [["a loan that is borrowed", 4], ["a loan that is overdue", -3]] as const) {
  test(`ReturnBook moves LoanStage from ${name} to Returned`, async () => {
    const loans = implLoanGateway();
    await loans.saveLoan(loan("L1", dueInDays));
    const returnBook = implReturnBook(loans);
    await assertTransition({
      root, useCase: "implReturnBook", name, state: "LoanStage",
      observe: async () => loanStageOf((await loans.findLoan("L1")) as Loan, now),
      act: () => returnBook({ loanId: "L1", now: now.toISOString() }),
    });
  });
}

test("ReturnBook moves the availability of the book, which is derived from LoanStage, from OnLoan to Available", async () => {
  const loans = implLoanGateway();
  await loans.saveLoan(loan("L1", 4));
  const returnBook = implReturnBook(loans);
  const book = { id: "B1", title: "Title", categoryId: "C1", branchId: "R1" };
  await assertTransition({
    root, useCase: "implReturnBook", name: "the book of a returned loan", state: "BookAvailability",
    observe: async () => bookAvailabilityOf(book, await loans.loansOfBook("B1")),
    act: () => returnBook({ loanId: "L1", now: now.toISOString() }),
  });
});

test("PayFine moves FineStatus from Unpaid to Paid", async () => {
  const fines = implFineGateway();
  await fines.saveFine(fine("F1"));
  const payFine = implPayFine(fines);
  await assertTransition({
    root, useCase: "implPayFine", name: "an unpaid fine", state: "FineStatus",
    observe: async () => fineStatusOf((await fines.findFine("F1")) as Fine),
    act: () => payFine({ fineId: "F1", now: now.toISOString() }),
  });
});

for (const [name, extra] of [["a waiting reservation", {}], ["a reservation that is ready", { readyAt: new Date(now.getTime() - 3600 * 1000) }]] as const) {
  test(`CancelReservation moves ReservationStage from ${name} to Cancelled`, async () => {
    const reservations = implReservationGateway();
    await reservations.saveReservation(reservation("R1", extra));
    const cancel = implCancelReservation(reservations);
    await assertTransition({
      root, useCase: "implCancelReservation", name, state: "ReservationStage",
      observe: async () => reservationStageOf((await reservations.findReservation("R1")) as Reservation, now),
      act: () => cancel({ reservationId: "R1", now: now.toISOString() }),
    });
  });
}

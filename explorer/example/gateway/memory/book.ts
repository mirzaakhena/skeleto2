import type { LibraryStore } from "../../config/library_store.js";
import type { FindBook } from "../book.js";

/**
 * Cari buku
 *
 * Membaca satu buku dari penyimpanan.
 *
 * @Gateway {"system": "database"}
 */
export function implFindBook(store: LibraryStore): FindBook {
  return async (ctx, id) => store.books.get(id);
}

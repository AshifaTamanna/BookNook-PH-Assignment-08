export const addBookFormResetEvent = "booknook:add-book-form-reset";

export function requestAddBookFormReset() {
  if (typeof window !== "undefined") {
    window.dispatchEvent(new Event(addBookFormResetEvent));
  }
}

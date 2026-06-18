import { CATEGORY_MAP } from "../data/categories";

const TITLE_MAX = 80;
const NOTES_MAX = 280;
const AMOUNT_MAX = 100_000_000;

/**
 * Validate expense form values.
 * Returns an object of field -> error message. Empty object = valid.
 */
export function validateExpense(values) {
  const errors = {};

  const title = (values.title || "").trim();
  if (!title) {
    errors.title = "Title is required.";
  } else if (title.length > TITLE_MAX) {
    errors.title = `Title must be ${TITLE_MAX} characters or fewer.`;
  }

  if (values.amount === "" || values.amount === null || values.amount === undefined) {
    errors.amount = "Amount is required.";
  } else {
    const amount = Number(values.amount);
    if (Number.isNaN(amount)) {
      errors.amount = "Amount must be a number.";
    } else if (amount <= 0) {
      errors.amount = "Amount must be greater than zero.";
    } else if (amount > AMOUNT_MAX) {
      errors.amount = "Amount is too large.";
    }
  }

  if (!values.category || !CATEGORY_MAP[values.category]) {
    errors.category = "Please select a category.";
  }

  if (!values.date) {
    errors.date = "Date is required.";
  } else if (Number.isNaN(new Date(values.date).getTime())) {
    errors.date = "Please enter a valid date.";
  }

  const notes = (values.notes || "").trim();
  if (notes.length > NOTES_MAX) {
    errors.notes = `Notes must be ${NOTES_MAX} characters or fewer.`;
  }

  return errors;
}

export function hasErrors(errors) {
  return Object.keys(errors).length > 0;
}

export { TITLE_MAX, NOTES_MAX };

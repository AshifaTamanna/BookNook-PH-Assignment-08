import {
  IsIn,
  IsInt,
  IsNotEmpty,
  MaxLength,
  Min,
  validateSync,
} from "class-validator";
import { bookCategories } from "./books";

export type AddBookField =
  | "title"
  | "author"
  | "category"
  | "description"
  | "availableCopies";

export type AddBookFieldErrors = Partial<Record<AddBookField, string>>;

type AddBookValues = Record<AddBookField, string | number>;

const addBookFields: AddBookField[] = [
  "title",
  "author",
  "category",
  "description",
  "availableCopies",
];

class AddBookDto {
  @IsNotEmpty({ message: "Enter a book title." })
  @MaxLength(160, { message: "Book title cannot exceed 160 characters." })
  title = "";

  @IsNotEmpty({ message: "Enter the author name." })
  @MaxLength(120, { message: "Author name cannot exceed 120 characters." })
  author = "";

  @IsIn([...bookCategories], { message: "Choose a book category." })
  category = "";

  @IsNotEmpty({ message: "Enter a short description." })
  @MaxLength(2000, { message: "Description cannot exceed 2000 characters." })
  description = "";

  @IsInt({ message: "Enter a whole number of copies." })
  @Min(1, { message: "At least one copy is required." })
  availableCopies = 1;
}

export function getAddBookFieldErrors(
  values: AddBookValues,
): AddBookFieldErrors {
  const dto = Object.assign(new AddBookDto(), values);
  const validationErrors = validateSync(dto);
  const fieldErrors: AddBookFieldErrors = {};

  for (const error of validationErrors) {
    const field = addBookFields.find((name) => name === error.property);
    const message = Object.values(error.constraints ?? {})[0];
    if (field && message) {
      fieldErrors[field] = message;
    }
  }

  return fieldErrors;
}

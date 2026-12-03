import {
  IsEmail,
  IsNotEmpty,
  IsOptional,
  IsUrl,
  MinLength,
  validateSync,
} from "class-validator";

type AuthFormMode = "login" | "register";

type AuthFormValues = {
  name: string;
  email: string;
  password: string;
  photoUrl?: string;
};

class LoginCredentialsDto {
  @IsNotEmpty()
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty()
  password = "";
}

class RegistrationCredentialsDto {
  @IsNotEmpty()
  name = "";

  @IsNotEmpty()
  @IsEmail({}, { message: "Enter a valid email address." })
  email = "";

  @IsNotEmpty()
  @MinLength(8, { message: "Password must be at least 8 characters." })
  password = "";

  @IsOptional()
  @IsUrl(
    { require_protocol: true, require_tld: false },
    { message: "Enter a valid photo URL." },
  )
  photoUrl?: string;
}

export function getAuthValidationMessage(
  mode: AuthFormMode,
  values: AuthFormValues,
): string | null {
  const credentials =
    mode === "register"
      ? Object.assign(new RegistrationCredentialsDto(), values)
      : Object.assign(new LoginCredentialsDto(), values);
  const errors = validateSync(credentials);

  if (errors.some((error) => error.constraints?.isNotEmpty)) {
    return "Please fill in all the required information.";
  }

  for (const error of errors) {
    const message = Object.values(error.constraints ?? {})[0];
    if (message) {
      return message;
    }
  }

  return null;
}

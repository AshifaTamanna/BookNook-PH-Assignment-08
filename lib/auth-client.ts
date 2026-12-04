import { createAuthClient } from "better-auth/react";
import { inferAdditionalFields, jwtClient } from "better-auth/client/plugins";

export const authClient = createAuthClient({
  plugins: [
    jwtClient(),
    inferAdditionalFields({
      user: {
        phoneNumber: { type: "string", required: false, input: true },
        address: { type: "string", required: false, input: true },
      },
    }),
  ],
});
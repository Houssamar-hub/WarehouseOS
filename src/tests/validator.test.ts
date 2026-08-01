import { registerSchema } from "@/lib/validators";

describe("Register Validator", () => {
  it("should validate correct data", () => {
    const result = registerSchema.safeParse({
      name: "Houssam",
      email: "houssam@gmail.com",
      password: "12345678",
      confirmPassword: "12345678",
    });

    expect(result.success).toBe(true);
  });

  it("should reject invalid email", () => {
    const result = registerSchema.safeParse({
      name: "Houssam",
      email: "invalid-email",
      password: "12345678",
      confirmPassword: "12345678",
    });

    expect(result.success).toBe(false);
  });

  it("should reject different passwords", () => {
    const result = registerSchema.safeParse({
      name: "Houssam",
      email: "houssam@gmail.com",
      password: "12345678",
      confirmPassword: "87654321",
    });

    expect(result.success).toBe(false);
  });
});
const { validateProfile } = require("../validation.js");

describe("Input Validation", () => {

  test("rejects empty email", () => {
    expect(validateProfile("name", "").error).toBe("EMAIL_ERROR");
  });

  test("rejects invalid email", () => {
    expect(validateProfile("name", "invalid-email").error).toBe("EMAIL_ERROR");
  });

  test("accepts valid email", () => {
    expect(validateProfile("name", "test@example.com")).toBeNull();
  });

  test("rejects empty name", () => {
    expect(validateProfile("", "test@example.com").error).toBe("NAME_ERROR");
  });

  test("rejects short name", () => {
    expect(validateProfile("A", "test@example.com").error).toBe("NAME_ERROR");
  });

  test("accepts valid name", () => {
    expect(validateProfile("John", "test@example.com")).toBeNull();
  });

});
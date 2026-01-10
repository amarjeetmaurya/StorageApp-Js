// src/tests/auth.test.js
import request from "supertest";
import app from "../app.js";

describe("Auth Routes", () => {
  it("should request OTP", async () => {
    const res = await request(app)
      .post("/auth/otp/request")
      .send({ email: "test@example.com", purpose: "SIGNUP" });

    expect(res.statusCode).toBe(200);
    expect(res.body.success).toBe(true);
  });

  it("should fail without email", async () => {
    const res = await request(app)
      .post("/auth/otp/request")
      .send({ purpose: "SIGNUP" });

    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });
});

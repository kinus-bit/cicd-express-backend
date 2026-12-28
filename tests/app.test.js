const request = require("supertest");
const app = require("../src/app");

const {describe, it } = require("node:test");
const assert = require("node:assert/strict");

describe("Student API Tests", () => {
    it("GET / should return welcome message", async () => {
        const response = await request(app).get("/");

        assert.equal(response.statusCode, 200);
        assert.equal(
            response.body.message,
            "Welcome to our Student API"
        );
    });

    it("GET / health should return OK", async () => {
        const response = await request(app).get("/health");

        assert.equal(response.statusCode, 200);
        assert.equal(response.body.status, "OK");
    });

    it("GET /students should return students", async () => {
        const response = await request(app).get("/students");

        assert.equal(response.statusCode, 200);
        assert.equal(
            response.body.length, 2);
    });
});
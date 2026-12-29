import { expect, test } from "bun:test";
import { app } from "@/index";

test("GET / responds with 200", async () => {
  const response = await app.request("/");

  expect(response.status).toBe(200);
});

test.each(["/static/css/styles.css", "/static/fonts/BebasNeue.woff2"])(
  "GET %s responds with 200",
  async (path) => {
    const response = await app.request(path);

    expect(response.status).toBe(200);
  },
);

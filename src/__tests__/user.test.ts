import app from "../index";
import request from "supertest";

describe("API Users - Integration Test", () => {

  let userId: number;

  // 🔹 TEST POST
  it("POST /api/users - should create user", async () => {
    const res = await request(app)
      .post("/api/users")
      .send({
        nom: "Rakoto",
        prenom: "Jean",
        tel: "0340000000",
        adresse: "Tana",
      });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty("id");

    userId = res.body.id;
  });

  // 🔹 TEST GET
  it("GET /api/users - should return users", async () => {
    const res = await request(app).get("/api/users");

    expect(res.status).toBe(200);
    expect(res.body.length).toBeGreaterThan(0);
  });

  // 🔹 TEST DELETE
  it("DELETE /api/users/:id - should delete user", async () => {
    const res = await request(app).delete(`/api/users/${userId}`);

    expect(res.status).toBe(200);
    expect(res.body.message).toBe("Utilisateur supprimé");
  });

  // 🔹 VERIFICATION après suppression
  it("GET /api/users - should be empty after delete", async () => {
    const res = await request(app).get("/api/users");

    expect(res.status).toBe(200);
    expect(res.body.find((u: any) => u.id === userId)).toBeUndefined();
  });

});
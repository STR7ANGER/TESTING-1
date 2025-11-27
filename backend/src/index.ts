import express from "express";
import { prisma} from "./lib/prisma";

const app = express();

//Middleware
app.use(express.json());

//Health check route
app.get("/", (req, res) => {
  res.send("TS Backend is running!");
});

//Get all users
app.get("/users", async (req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});

//Get a user by id
app.get("/users/:id", async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.findUnique({ where: { id: Number(id) } });
  res.json(user);
});

//Create a user
app.post("/users", async (req, res) => {
  const { name, email } = req.body;
  const user = await prisma.user.create({ data: { name, email } });
  res.json(user);
});

//Update a user
app.put("/users/:id", async (req, res) => {
  const { id } = req.params;
  const { name, email } = req.body;
  const user = await prisma.user.update({ where: { id: Number(id) }, data: { name, email } });
  res.json(user);
});

//Delete a user
app.delete("/users/:id", async (req, res) => {
  const { id } = req.params;
  const user = await prisma.user.delete({ where: { id: Number(id) } });
  res.json(user);
});

//Start the server
app.listen(3000, () => console.log("Server running on port 3000"));

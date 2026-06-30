import express from "express";
import { prismaclient } from "@repo/db/index.ts";

const app = express();

app.use(express.json());

app.get("/users", (req, res) => {
  prismaclient.users.findMany()
    .then(users => {
      res.json(users);
    })
    .catch(err => {
      res.status(500).json({ error: err.message });
    });
})

app.post("/user", (req, res) => {
  console.log("BODY:", req.body);
  const { username, password } = req.body;

  if (!username || !password) {
    res.status(400).json({ error: "Username and password are required" });
    return;
  }

  prismaclient.user.create({
    data: { username, password }
  })
    .then(user => {
      res.status(201).json(user);
    })
    .catch(err => {
      console.error("FULL ERROR:", err);   // <-- log full error object
      res.status(500).json({ error: err.message, name: err.name });
    });
});

app.listen(8080,()=>{
  console.log('running on 8080');
});
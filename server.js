import jsonServer from "json-server";
const server = jsonServer.create();
const router = jsonServer.router("db.json");
const middlewares = jsonServer.defaults();

server.use(middlewares);
server.use(jsonServer.bodyParser);

// Endpoint login simulado
server.post("/usuarios/api/login/", (req, res) => {
  const { username, password } = req.body;
  const db = router.db.get("usuarios").value();
  const user = db.find(u => u.username === username && u.password === password);

  if (user) {
    res.json({ access: "fake-jwt-token", refresh: "fake-refresh-token" });
  } else {
    res.status(401).json({ message: "Credenciales inválidas" });
  }
});

// Endpoint perfil
server.get("/usuarios/api/perfil/", (req, res) => {
  const user = router.db.get("usuarios").find({ id: 1 }).value();
  res.json(user);
});

// Endpoint actualizar foto
server.put("/usuarios/api/perfil/foto/", (req, res) => {
  const { foto } = req.body;
  router.db.get("usuarios").find({ id: 1 }).assign({ foto }).write();
  res.json({ foto });
});

// Otros endpoints
server.use("/usuarios/api", router);

server.listen(8010, () => {
  console.log("Mock API corriendo en http://localhost:8010");
});

require("dotenv").config({ path: __dirname + "/.env" });

const express = require("express");
const mongoose = require("mongoose");

const app = express();
app.use(express.json());

// ✅ Ruta raíz para probar en navegador
app.get("/", (req, res) => res.send("API funcionando 🚀"));

// ✅ Rutas CRUD
const itemRoutes = require("./routes/ItemRoutes");
app.use("/api/items", itemRoutes);

// ✅ Conexión a Mongo (no bloquea el servidor)
mongoose
  .connect(process.env.MONGODB_URI)
  .then(() => console.log("✅ Conexión exitosa a MongoDB Atlas"))
  .catch((err) => console.error("❌ Error de conexión:", err.message));

// ✅ Levantar servidor (esto evita el 'clean exit')
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Servidor corriendo en http://localhost:${PORT}`));
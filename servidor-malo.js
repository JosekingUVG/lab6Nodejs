import http from "http"
import fs from "fs/promises"
import path from "path"
import { ok } from "assert"

const PORT = 3000

const server = http.createServer(async (req, res) => {
  if (req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/plain" })
    res.end("Servidor activo")
    return
  }

  if (req.url === "/info") {
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
    res.end(JSON.stringify({ message: "Ruta de información", Curso: "Sistemas y tecnologías web", tecnología: "Node.js" }))
    return
  }

  if (req.url === "/api/student") {
    const filePath = path.join(process.cwd(), "datos.json")
    const texto = await fs.readFile(filePath, "utf-8")
    res.writeHead(200, { "Content-Type": "application/json" })
    res.end(texto)
    return
  }
  
  if(req.url === "/saludo"){
    res.writeHead(200, { "Content-Type": "text/plain; charset=utf-8" })
    res.end("¡Hola! Bienvenido al servidor")
    return
  }

  if(req.url === "/api/status"){
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" })
    res.end(JSON.stringify({ ok: true, status: "Servidor funcionando correctamente",puerto: PORT }))
    return
  }

  res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" })
  res.end(`Ruta no encontrada: ${req.url}`)
})

server.listen(PORT, () => {
  console.log("Servidor corriendo en http://localhost:3000")
})
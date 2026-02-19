const http = require('http');
http.createServer((req, res) => {
    if (req.url == "/usuario") {
 const usuario = {
    nombre: "estefani",
    rol: "Ingeniero",
    activo: true
  };
  const data=JSON.stringify(usuario);
  res.writeHead(200,{
    "Content-Type": "application/json",
    "Access-Control-Alow-Origin":"*"
  });
  res.end(data);
    } 
   }).listen(3000);

console.log("Servidor activo en http://localhost:3000/");
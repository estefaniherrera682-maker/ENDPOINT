const http = require('http');

const aprendices = [
    { id: 1, nombre: "Estefani", programa: "ADSO" },
    { id: 2, nombre: "Carlos", programa: "Multimedia" },
    { id: 3, nombre: "Laura", programa: "Contabilidad" }
];

const server = http.createServer((req, res) => {
    if (req.method === "GET" && req.url === "/aprendices") {
        res.writeHead(200, { 
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*"
        });

        res.end(JSON.stringify(aprendices));
    }

    else {
        res.writeHead(404, { "Content-Type": "text/plain" });
        res.end("Endpoint no encontrado");
    }
});

server.listen(3000, () => {
    console.log("Servidor corriendo en http://localhost:3000");
});

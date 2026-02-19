// Este arquivo é usado apenas se a Hostinger rodar Node.js
// Para deploy estático, pode ignorar este arquivo
const http = require('http')
const fs = require('fs')
const path = require('path')

const PORT = process.env.PORT || 3001
const DIST = path.join(__dirname, 'dist')

const server = http.createServer((req, res) => {
  let filePath = path.join(DIST, req.url === '/' ? 'index.html' : req.url)
  if (!fs.existsSync(filePath)) filePath = path.join(DIST, 'index.html')
  const ext = path.extname(filePath)
  const types = { '.html': 'text/html', '.js': 'application/javascript', '.css': 'text/css', '.png': 'image/png', '.ico': 'image/x-icon' }
  res.writeHead(200, { 'Content-Type': types[ext] || 'text/plain' })
  fs.createReadStream(filePath).pipe(res)
})

server.listen(PORT, () => console.log(`WIFORCE rodando na porta ${PORT}`))

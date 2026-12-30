import http from 'node:http';
import path from 'node:path';
import {readFile} from 'node:fs/promises';
import {pathToFileURL} from 'node:url';
const root=path.resolve(import.meta.dirname,'..');
const types={'.html':'text/html; charset=utf-8','.css':'text/css; charset=utf-8','.js':'text/javascript; charset=utf-8','.json':'application/json; charset=utf-8','.svg':'image/svg+xml','.jpg':'image/jpeg','.jpeg':'image/jpeg','.png':'image/png','.webp':'image/webp','.txt':'text/plain; charset=utf-8','.xml':'application/xml; charset=utf-8'};
export function createServer(){return http.createServer(async(req,res)=>{try{let pathname=decodeURIComponent(new URL(req.url,'http://localhost').pathname);if(pathname==='/')pathname='/index.html';const relative=pathname.replace(/^\/+/, '');const top=relative.split('/')[0];if(!['index.html','app.js','catalog.js','styles.css','assets','data','robots.txt','sitemap.xml','LICENSE','DATA_SOURCES.md'].includes(top)){res.writeHead(404);res.end('Not found');return;}const file=path.resolve(root,relative);if(!file.startsWith(root+path.sep)||relative.includes('..')){res.writeHead(404);res.end('Not found');return;}const body=await readFile(file);res.writeHead(200,{'Content-Type':types[path.extname(file)]||'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-cache'});res.end(body);}catch{res.writeHead(404);res.end('Not found');}});}
if(process.argv[1]&&import.meta.url===pathToFileURL(path.resolve(process.argv[1])).href){const port=Number(process.env.PORT||4173);createServer().listen(port,'127.0.0.1',()=>console.log('Hồ sơ Toàn cầu: http://127.0.0.1:'+port));}


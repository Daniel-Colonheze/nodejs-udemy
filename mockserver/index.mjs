// ES modules - padrao de modulos nos navegadores
// continua aq para fins didaticos e eu saber que nao tem apenas uma for de fazer a comunicacao 
import { createServer } from 'node:http' ;

const hostname = '127.0.0.1';
const port = 3000;

const server = createServer((req, res) => {
    res.end('Aplicacao web HTTP');
});

server.listen(port, hostname, () => {
    console.log(`Server em execucao: http://${hostname}:${port}/`);
});
//1 import json-server
const jsonServer = require('json-server')

//2 create an intance of jsonserver
const server = jsonServer.create()

//3 create a middleware
const middleware = jsonServer.defaults()

//4 create router
const router = jsonServer.router('db.json')

//5 
server.use(middleware)
server.use(router)

//6 define port
const PORT = 3000 || process.env.PORT

//7 
server.listen(PORT,()=>{
    console.log(`the json server running on port ${PORT}`);
    
})
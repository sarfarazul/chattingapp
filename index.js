const http= require('http');
const express= require('express');
const path= require('path');
const { Server }=require('socket.io');
Host= 0.0.0.0
const PORT = process.env.PORT || 9000;
const app=express();
const server= http.createServer(app);
const io=new Server(server);

//socket.io
io.on('connection', (socket)=>{
   socket.on('user-message', (message)=>{
    // console.log('a new user message',  message);
    io.emit('message', message);
   });
});

// app.use(express.static(path.join(__dirname, 'public')));

app.use(express.static(path.resolve("./public")));
app.get('/', (req, res)=>{
  return res.sendFile('/public/index.html');
//  return res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

server.listen(PORT, '0.0.0.0',()=> console.log(`port started  ${PORT}`));

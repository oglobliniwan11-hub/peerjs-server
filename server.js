const express = require('express');
const { ExpressPeerServer } = require('peer');

const app = express();
const server = app.listen(process.env.PORT || 10000);

const peerServer = ExpressPeerServer(server, {
  debug: true,
  path: '/peerjs',
  allow_discovery: true
});

app.use('/peerjs', peerServer);

app.get('/', (req, res) => {
  res.send('PeerJS Server работает! ✅');
});

console.log('PeerJS server running on port', process.env.PORT || 10000);

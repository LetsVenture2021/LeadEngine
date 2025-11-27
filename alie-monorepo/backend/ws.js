const WebSocket = require('ws');
const emitter = require('./emitter');

function startWebsocket(port = 8080){
  const wss = new WebSocket.Server({ port });

  function broadcast(data){
    wss.clients.forEach(client => {
      if(client.readyState === WebSocket.OPEN){
        client.send(JSON.stringify(data));
      }
    });
  }

  emitter.on('lead_ingested', lead => broadcast({ type: 'lead', lead }));
  emitter.on('score_updated', table => broadcast({ type: 'scores', table }));

  return { wss, broadcast };
}

module.exports = { startWebsocket };

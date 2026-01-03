
import WebSocket from 'ws';

const signalingUrl = 'wss://amix-real.onrender.com';
const peerId = 'test-peer-' + Math.random().toString(16).slice(2);

console.log(`Connecting to ${signalingUrl} as ${peerId}...`);

const ws = new WebSocket(signalingUrl);

ws.on('open', () => {
    console.log('Connected!');
    ws.send(JSON.stringify({
        type: 'register',
        peerId: peerId
    }));
});

ws.on('message', (data) => {
    console.log('Received:', data.toString());
    const msg = JSON.parse(data.toString());
    if (msg.type === 'registered') {
        console.log('Successfully registered!');
        setTimeout(() => {
            console.log('Closing...');
            ws.close();
        }, 1000);
    }
});

ws.on('error', (err) => {
    console.error('WebSocket Error:', err);
});

ws.on('close', () => {
    console.log('Disconnected');
});

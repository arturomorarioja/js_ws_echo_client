import { output } from './utils.js';

const WS_URL = 'wss://echo.websocket.org';

// Connect to the WebSocket echo server
const socket = new WebSocket(WS_URL);

// Connection opened
socket.addEventListener('open', (event) => {
    output('Connected to echo server');
});

// Send message
document.querySelector('#frmWS').addEventListener('submit', (e) => {
    e.preventDefault();

    if (socket.readyState === WebSocket.OPEN) {
        const message = e.target.txtMessage.value.trim();
        socket.send(
            JSON.stringify({
                type: 'test',
                timestamp: Date.now(),
                message: message
            })
        );
    } else {
        output('Cannot send message. The WebSocket connection is closed.')
    }
});

// Listen for echoed messages
socket.addEventListener('message', (event) => {
    // Parse JSON if needed
    try {
        const data = JSON.parse(event.data);
        output('Received JSON:', data);
    } catch (e) {
        output('Received text:', event.data);
    }
});

// Handle errors
socket.addEventListener('error', (event) => {
    output('WebSocket error:', event);
});

// Force disconnect
document.querySelector('#btnDisconnect').addEventListener('click', (e) => {
    e.preventDefault();

    socket.close();
});

// Connection closed
socket.addEventListener('close', (event) => {
    output('Disconnected from echo server');
    output('Close code:', event.code);
});
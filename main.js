/**
- main.js - Streamer Dashboard Logic
- Corrected for v1.x event naming & v1.0.7+ payloads
 */

const client = new StreamerbotClient({
    host: '127.0.0.1',
    port: 8080,
    immediate: true
});

const statusIndicator = document.getElementById('status-indicator');

// The library uses lowercase 'connected' and 'disconnected'
client.on('connected', () => {
    console.log('Successfully connected to Streamer.bot');
    if (statusIndicator) {
        statusIndicator.innerText = 'Connected';
        statusIndicator.style.color = '#00ff00'; 
    }

    // Explicitly subscribe to Twitch ChatMessage events for v1.0.7+
    client.subscribe({
        Twitch: ['ChatMessage']
    });
});

client.on('disconnected', () => {
    console.warn('Disconnected from Streamer.bot');
    if (statusIndicator) {
        statusIndicator.innerText = 'Connecting to Streamer.bot...';
        statusIndicator.style.color = '#ff4444';
    }
});

// Subscription for Twitch messages
client.on('Twitch.ChatMessage', (payload) => {
    // Handle both pre-1.0 and v1.0.7+ payload structures
    const eventData = payload.data || payload;
    const msgObj = eventData.message || eventData;
    
    const displayName = msgObj.displayName || eventData.user?.name || 'User';
    const rawText = typeof msgObj.message === 'string' 
        ? msgObj.message 
        : (msgObj.message?.text || msgObj.text || '');

    if (!rawText) return;

    const chatArea = document.getElementById('live-chat');
    if (chatArea) {
        const msgElement = document.createElement('p');
        msgElement.innerHTML = `<strong>${displayName}:</strong> ${rawText}`;
        chatArea.prepend(msgElement);
    }
});

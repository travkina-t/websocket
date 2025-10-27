// Устанавливаем пакет: npm install ws
import { WebSocketServer } from 'ws';

const wss = new WebSocketServer({ port: 8080 });

wss.on('connection', (ws) => {
  console.log('Клиент подключился');

  // Отправляем сообщение клиенту
  ws.send('Добро пожаловать на сервер!');

  // Когда получаем сообщение от клиента
  ws.on('message', (message) => {
    console.log(`Сообщение от клиента: ${message}`);
    ws.send(`Вы сказали: ${message}`); // Эхо-ответ
  });

  // Когда клиент отключается
  ws.on('close', () => {
    console.log('Клиент отключился');
  });

  // Если произошла ошибка
  ws.on('error', (err) => {
    console.error('Ошибка WebSocket:', err);
  });
});

console.log('WebSocket сервер запущен на ws://localhost:8080');

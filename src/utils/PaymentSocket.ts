import {HubConnectionBuilder, LogLevel} from '@microsoft/signalr';
import {APP_HUB, APP_URL} from '../constants/Url';

// HubConnection
export const paymentHubConnection = new HubConnectionBuilder()
  .withUrl(`${APP_HUB}/paymentHub`) // URL backend thật (https hoặc IP)
  .configureLogging(LogLevel.Information)
  .withAutomaticReconnect([0, 2000, 5000, 10000]) // reconnect tự động: 0ms, 2s, 5s, 10s
  .build();

// Retry thủ công khi start lần đầu fail
let retryCount = 0;
const maxRetries = 10;

export const startPaymentHub = async () => {
  try {
    await paymentHubConnection.start();
    console.log('✅ SignalR connected');
    retryCount = 0; // reset khi connect thành công
  } catch (err) {
    console.error('❌ SignalR connection error:', err);
    retryCount++;
    if (retryCount <= maxRetries) {
      const interval = 5000 * retryCount; // tăng dần interval
      console.log(`⏳ Retrying SignalR connection in ${interval / 1000}s`);
      setTimeout(startPaymentHub, interval);
    } else {
      console.error('⚠️ Max retry reached. Could not connect SignalR.');
    }
  }
};

// Optional: log trạng thái reconnect
paymentHubConnection.onreconnecting(error => {
  console.log('🔄 SignalR reconnecting...', error);
});

paymentHubConnection.onreconnected(connectionId => {
  console.log('✅ SignalR reconnected! ConnectionId:', connectionId);
});

paymentHubConnection.onclose(error => {
  console.log('❌ SignalR closed!', error);
});

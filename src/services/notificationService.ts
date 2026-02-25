import { io, Socket } from 'socket.io-client';

class NotificationService {
  private socket: Socket | null = null;

  constructor() {
    // In development, the socket server is on the same host/port
    this.socket = io();
    this.setupListeners();
  }

  private setupListeners() {
    if (!this.socket) return;

    this.socket.on('new_notification', (data: { title: string; body: string }) => {
      this.showBrowserNotification(data.title, data.body);
    });
  }

  public async requestPermission() {
    if (!('Notification' in window)) {
      console.log('This browser does not support desktop notification');
      return false;
    }

    if (Notification.permission === 'granted') {
      return true;
    }

    if (Notification.permission !== 'denied') {
      const permission = await Notification.requestPermission();
      return permission === 'granted';
    }

    return false;
  }

  public showBrowserNotification(title: string, body: string) {
    if (Notification.permission === 'granted') {
      new Notification(title, {
        body,
        icon: 'https://upload.wikimedia.org/wikipedia/commons/thumb/c/c2/Green_check.svg/192px-Green_check.svg.png'
      });
    }
  }

  public sendNotification(title: string, body: string, room?: string) {
    if (this.socket) {
      this.socket.emit('send_notification', { title, body, room });
    }
  }

  public joinRoom(room: string) {
    if (this.socket) {
      this.socket.emit('join_room', room);
    }
  }
}

export const notificationService = new NotificationService();

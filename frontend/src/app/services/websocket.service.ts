import { Injectable } from '@angular/core';
import { Observable, Subject } from 'rxjs';
import { io, Socket } from 'socket.io-client';
import { environment } from '../../environments/environment';

@Injectable({
  providedIn: 'root'
})
export class WebSocketService {
  private socket: Socket | null = null;
  private notificationSubject = new Subject<any>();

  connect(role: string, tableId?: number): void {
    if (this.socket?.connected) {
      return;
    }

    this.socket = io(environment.wsUrl, {
      transports: ['websocket'],
      reconnection: true
    });

    this.socket.on('connect', () => {
      console.log('WebSocket connected');
      this.socket?.emit('register', { role, tableId });
    });

    this.socket.on('registered', (data: any) => {
      console.log('Registered:', data);
    });

    this.socket.on('order-update', (notification: any) => {
      console.log('Order update received:', notification);
      this.notificationSubject.next(notification);
    });

    this.socket.on('disconnect', () => {
      console.log('WebSocket disconnected');
    });

    this.socket.on('error', (error: any) => {
      console.error('WebSocket error:', error);
    });
  }

  disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  getNotifications(): Observable<any> {
    return this.notificationSubject.asObservable();
  }

  isConnected(): boolean {
    return this.socket?.connected || false;
  }
}

import { io, Socket } from 'socket.io-client';

class SocketService {
  private socket: Socket | null = null;
  private static instance: SocketService;

  public static getInstance(): SocketService {
    if (!SocketService.instance) {
      SocketService.instance = new SocketService();
    }
    return SocketService.instance;
  }

  public connect(userId: string): Socket {
    if (this.socket?.connected) {
      return this.socket;
    }

    this.socket = io(process.env.NEXT_PUBLIC_SOCKET_URL || 'http://localhost:3001', {
      auth: {
        userId
      },
      transports: ['websocket', 'polling']
    });

    this.socket.on('connect', () => {
      console.log('Socket connected:', this.socket?.id);
    });

    this.socket.on('disconnect', () => {
      console.log('Socket disconnected');
    });

    this.socket.on('connect_error', (error) => {
      console.error('Socket connection error:', error);
    });

    return this.socket;
  }

  public disconnect(): void {
    if (this.socket) {
      this.socket.disconnect();
      this.socket = null;
    }
  }

  public getSocket(): Socket | null {
    return this.socket;
  }

  public isConnected(): boolean {
    return this.socket?.connected || false;
  }

  // 채팅 관련 메서드들
  public joinChatRoom(chatRoomId: string): void {
    if (this.socket) {
      this.socket.emit('join_chat_room', { chatRoomId });
    }
  }

  public leaveChatRoom(chatRoomId: string): void {
    if (this.socket) {
      this.socket.emit('leave_chat_room', { chatRoomId });
    }
  }

  public sendMessage(chatRoomId: string, content: string): void {
    if (this.socket) {
      this.socket.emit('send_message', { chatRoomId, content });
    }
  }

  public onMessage(callback: (message: any) => void): void {
    if (this.socket) {
      this.socket.on('new_message', callback);
    }
  }

  public onUserJoined(callback: (data: any) => void): void {
    if (this.socket) {
      this.socket.on('user_joined', callback);
    }
  }

  public onUserLeft(callback: (data: any) => void): void {
    if (this.socket) {
      this.socket.on('user_left', callback);
    }
  }

  public onTyping(callback: (data: any) => void): void {
    if (this.socket) {
      this.socket.on('typing', callback);
    }
  }

  public onStopTyping(callback: (data: any) => void): void {
    if (this.socket) {
      this.socket.on('stop_typing', callback);
    }
  }

  public emitTyping(chatRoomId: string): void {
    if (this.socket) {
      this.socket.emit('typing', { chatRoomId });
    }
  }

  public emitStopTyping(chatRoomId: string): void {
    if (this.socket) {
      this.socket.emit('stop_typing', { chatRoomId });
    }
  }

  // 알림 관련 메서드들
  public onNotification(callback: (notification: any) => void): void {
    if (this.socket) {
      this.socket.on('notification', callback);
    }
  }

  // 연결 상태 확인
  public onConnect(callback: () => void): void {
    if (this.socket) {
      this.socket.on('connect', callback);
    }
  }

  public onDisconnect(callback: () => void): void {
    if (this.socket) {
      this.socket.on('disconnect', callback);
    }
  }
}

export default SocketService;

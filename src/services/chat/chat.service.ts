
import { io, Socket } from "socket.io-client";
import api from "../api";

export interface ChatMessage {
    id: number;
    consultationId?: number;
    receiverId?: number;
    senderId: number;
    content: string;
    createdAt: string;
    sender?: {
        id: number;
        name: string;
    };
    visualization?: boolean;
}

class ChatService {
    private socket: Socket | null = null;

    connect(token: string) {
        // Usa o hostname atual se for desenvolvimento para evitar problemas de IP fixo no .env
        const getBaseUrl = () => {
            const envUrl = process.env.REACT_APP_API_URL;
            // Se for desenvolvimento ou se não houver URL, usa o hostname atual
            if (process.env.NODE_ENV === 'development' || !envUrl) {
                return `http://${window.location.hostname}:5000`;
            }
            return envUrl;
        };

        const baseUrl = getBaseUrl();
        this.socket = io(baseUrl, {
            auth: {
                token: token,
            },
            transports: ['websocket'], // Force websocket transport for better mobile stability
        });

        this.socket.on("connect", () => {
            console.log("Connected to WebSocket");
        });

        this.socket.on("disconnect", () => {
            console.log("Disconnected from WebSocket");
        });
    }

    disconnect() {
        if (this.socket) {
            this.socket.disconnect();
            this.socket = null;
        }
    }

    joinRoom(userId: number, consultationId?: number) {
        if (this.socket) {
            this.socket.emit("joinRoom", { consultationId, userId });
        }
    }

    sendMessage(senderId: number, receiverId: number, content: string, consultationId?: number) {
        if (this.socket) {
            this.socket.emit("sendMessage", { consultationId, receiverId, senderId, content });
        }
    }

    onNewMessage(callback: (message: ChatMessage) => void) {
        if (this.socket) {
            this.socket.on("newMessage", callback);
        }
    }

    onUserStatus(callback: (status: { userId: number, status: string }) => void) {
        if (this.socket) {
            this.socket.on("userStatus", callback);
        }
    }

    offNewMessage() {
        if (this.socket) {
            this.socket.off("newMessage");
        }
    }

    offUserStatus() {
        if (this.socket) {
            this.socket.off("userStatus");
        }
    }

    onActiveUsers(callback: (userIds: number[]) => void) {
        if (this.socket) {
            this.socket.on("activeUsers", callback);
        }
    }

    offActiveUsers() {
        if (this.socket) {
            this.socket.off("activeUsers");
        }
    }

    markAsRead(userId: number, consultationId?: number, otherUserId?: number) {
        if (this.socket) {
            this.socket.emit("markRead", { consultationId, otherUserId });
        }
    }

    onMessagesRead(callback: (data: { consultationId?: number, otherUserId?: number, readBy: number }) => void) {
        if (this.socket) {
            this.socket.on("messagesRead", callback);
        }
    }

    offMessagesRead() {
        if (this.socket) {
            this.socket.off("messagesRead");
        }
    }

    async getHistory(consultationId: number): Promise<ChatMessage[]> {
        const response = await api.get(`/chat/consultation/${consultationId}`);
        return response.data.data || [];
    }

    async getDirectHistory(otherUserId: number): Promise<ChatMessage[]> {
        const response = await api.get(`/chat/direct/${otherUserId}`);
        return response.data.data || [];
    }

    async getUnreadCount(): Promise<number> {
        try {
            const response = await api.get('/chat/unread/count');
            return response.data.data || 0;
        } catch (error) {
            console.error("Error fetching unread count", error);
            return 0;
        }
    }

    async getUnreadChats(): Promise<any[]> {
        try {
            const response = await api.get('/chat/unread/list');
            return response.data.data || [];
        } catch (error) {
            console.error("Error fetching unread chats", error);
            return [];
        }
    }
}

export default new ChatService();

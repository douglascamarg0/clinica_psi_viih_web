
import api from "../api";

export interface Notification {
    id: number;
    userId: number;
    type: string;
    title: string;
    message: string;
    link?: string;
    isRead: boolean;
    createdAt: string;
}

class NotificationsService {
    async findAll(): Promise<Notification[]> {
        const response = await api.get('/notifications');
        return response.data.data || [];
    }

    async getUnreadCount(): Promise<number> {
        try {
            const response = await api.get('/notifications/unread-count');
            return response.data.data !== undefined ? response.data.data : 0;
        } catch (error) {
            console.error("Error fetching notification count", error);
            return 0;
        }
    }

    async markAsRead(id: number): Promise<void> {
        await api.patch(`/notifications/${id}/read`);
    }

    async markAllAsRead(): Promise<void> {
        await api.post('/notifications/read-all');
    }
}

export default new NotificationsService();

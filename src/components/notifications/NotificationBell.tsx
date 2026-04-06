import React, { useState, useEffect, useRef } from "react";
import { Bell, MessageSquare, Calendar, FileText, Share2 } from "lucide-react";
import { useNavigate } from "react-router-dom";
import notificationsService, {
  Notification,
} from "../../services/notifications/notifications.service";
import {
  NotificationContainer,
  BellButton,
  Badge,
  Dropdown,
  Header,
  NotificationList,
  NotificationItem,
  EmptyState,
  Footer,
  MarkAllButton,
  NotificationContent,
  NotificationTitle,
  NotificationMessage,
  NotificationTime,
  IconContainer,
} from "./styles";
import { formatDistanceToNow } from "date-fns";
import { ptBR } from "date-fns/locale";

const NotificationBell: React.FC = () => {
  const [notifications, setNotifications] = useState<Notification[]>([]);
  const [unreadCount, setUnreadCount] = useState(0);
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  const fetchNotifications = async () => {
    try {
      const data = await notificationsService.findAll();
      setNotifications(data);
      const count = await notificationsService.getUnreadCount();
      setUnreadCount(count);
    } catch (error) {
      console.error("Error fetching notifications", error);
    }
  };

  useEffect(() => {
    fetchNotifications();
    // Poll every 60 seconds
    const interval = setInterval(fetchNotifications, 60000);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleBellClick = () => {
    setIsOpen(!isOpen);
    if (!isOpen) {
      fetchNotifications();
    }
  };

  const handleNotificationClick = async (notification: Notification) => {
    if (!notification.isRead) {
      try {
        await notificationsService.markAsRead(notification.id);
        setUnreadCount((prev) => Math.max(0, prev - 1));
        setNotifications((prev) =>
          prev.map((n) =>
            n.id === notification.id ? { ...n, isRead: true } : n,
          ),
        );
      } catch (error) {
        console.error("Error marking notification as read", error);
      }
    }
    setIsOpen(false);
    if (notification.link) {
      navigate(notification.link);
    }
  };

  const handleMarkAllAsRead = async () => {
    try {
      await notificationsService.markAllAsRead();
      setUnreadCount(0);
      setNotifications((prev) => prev.map((n) => ({ ...n, isRead: true })));
    } catch (error) {
      console.error("Error marking all notifications as read", error);
    }
  };

  const getIcon = (type: string) => {
    switch (type) {
      case "chat":
        return <MessageSquare size={18} />;
      case "consultation":
        return <Calendar size={18} />;
      case "medical_record":
        return <FileText size={18} />;
      case "material":
        return <Share2 size={18} />;
      default:
        return <Bell size={18} />;
    }
  };

  return (
    <NotificationContainer ref={dropdownRef}>
      <BellButton onClick={handleBellClick} title="Notificações">
        <Bell size={22} />
        {unreadCount > 0 && (
          <Badge>{unreadCount > 9 ? "9+" : unreadCount}</Badge>
        )}
      </BellButton>

      {isOpen && (
        <Dropdown>
          <Header>
            <h3>Notificações</h3>
            {unreadCount > 0 && (
              <MarkAllButton onClick={handleMarkAllAsRead}>
                Marcar todas como lidas
              </MarkAllButton>
            )}
          </Header>
          <NotificationList>
            {notifications.length > 0 ? (
              notifications.map((notification) => (
                <NotificationItem
                  key={notification.id}
                  $isRead={notification.isRead}
                  onClick={() => handleNotificationClick(notification)}
                >
                  <IconContainer $type={notification.type}>
                    {getIcon(notification.type)}
                  </IconContainer>
                  <NotificationContent>
                    <NotificationTitle>{notification.title}</NotificationTitle>
                    <NotificationMessage>
                      {notification.message}
                    </NotificationMessage>
                    <NotificationTime>
                      {formatDistanceToNow(new Date(notification.createdAt), {
                        addSuffix: true,
                        locale: ptBR,
                      })}
                    </NotificationTime>
                  </NotificationContent>
                </NotificationItem>
              ))
            ) : (
              <EmptyState>Nenhuma notificação</EmptyState>
            )}
          </NotificationList>
          <Footer onClick={() => setIsOpen(false)}>Fechar</Footer>
        </Dropdown>
      )}
    </NotificationContainer>
  );
};

export default NotificationBell;

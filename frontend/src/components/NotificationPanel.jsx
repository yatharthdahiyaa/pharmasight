import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Bell, X, Check, AlertCircle, Info, FileText } from 'lucide-react';

import { useTrials } from '../hooks/useTrials';

const NotificationPanel = ({ onClose }) => {
    // Auto-update notifications every 1 minute (60000ms)
    const { trials } = useTrials({ pollingInterval: 60000 });

    const notifications = React.useMemo(() => {
        // 1. Map High Risk Trials to Alerts
        const highRiskAlerts = trials
            .filter(t => t.threatLevel === 'High')
            .slice(0, 5) // Top 5 high risk
            .map(t => ({
                id: `alert-${t.id}`,
                title: "Critical Risk Alert",
                description: `${t.title.substring(0, 60)}... flagged as High Risk (Score: ${t.threatScore})`,
                time: "Recently",
                type: "alert",
                read: false,
                trialId: t.id
            }));

        // 2. Add some "System" notifications for context
        const systemNotes = [
            {
                id: 'sys-1',
                title: "System Update",
                description: "PharmaSight AI model updated to v2.4 with improved accuracy.",
                time: "2 hours ago",
                type: "success",
                read: true
            },
            {
                id: 'sys-2',
                title: "Database Maintenance",
                description: "Scheduled maintenance completed successfully.",
                time: "Yesterday",
                type: "info",
                read: true
            }
        ];

        return [...highRiskAlerts, ...systemNotes];
    }, [trials]);

    const unreadCount = notifications.filter(n => !n.read).length;

    return (
        <motion.div
            className="absolute top-16 right-0 w-80 md:w-96 bg-card border rounded-2xl shadow-2xl overflow-hidden z-50"
            initial={{ opacity: 0, y: 10, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 10, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            role="dialog"
            aria-modal="true"
            aria-labelledby="notification-title"
        >
            <div className="p-4 border-b flex items-center justify-between bg-muted/30">
                <div className="flex items-center gap-2">
                    <Bell size={16} className="text-[#006666]" aria-hidden="true" />
                    <span id="notification-title" className="font-semibold text-foreground">Notifications</span>
                    {unreadCount > 0 && (
                        <span className="bg-[#006666] text-white text-[10px] px-1.5 py-0.5 rounded-full font-bold" aria-label={`${unreadCount} unread notifications`}>
                            {unreadCount}
                        </span>
                    )}
                </div>
                <button
                    onClick={onClose}
                    className="p-1 hover:bg-black/5 rounded-full transition-colors"
                    aria-label="Close notifications"
                >
                    <X size={16} className="text-muted-foreground" aria-hidden="true" />
                </button>
            </div>

            <div className="max-h-[400px] overflow-y-auto" role="list" aria-live="polite">
                {notifications.length > 0 ? (
                    notifications.map((item) => (
                        <div
                            key={item.id}
                            className={`p-4 border-b last:border-0 hover:bg-muted/20 transition-colors cursor-pointer relative ${!item.read ? 'bg-[#006666]/5' : ''}`}
                            role="listitem"
                            tabIndex={0}
                            aria-label={`${item.title}. ${item.description}. ${item.time}`}
                        >
                            {!item.read && (
                                <span className="absolute top-4 right-4 w-2 h-2 bg-[#006666] rounded-full" />
                            )}
                            <div className="flex gap-3">
                                <div className={`mt-1 w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${item.type === 'alert' ? 'bg-red-100 text-red-600' :
                                    item.type === 'success' ? 'bg-green-100 text-green-600' :
                                        'bg-blue-100 text-blue-600'
                                    }`} aria-hidden="true">
                                    {item.type === 'alert' ? <AlertCircle size={14} /> :
                                        item.type === 'success' ? <FileText size={14} /> :
                                            <Info size={14} />}
                                </div>
                                <div>
                                    <h4 className={`text-sm font-medium mb-1 ${!item.read ? 'text-[#004c4c]' : 'text-foreground'}`}>
                                        {item.title}
                                    </h4>
                                    <p className="text-xs text-muted-foreground leading-relaxed mb-2">
                                        {item.description}
                                    </p>
                                    <span className="text-[10px] text-muted-foreground/70 font-medium">
                                        {item.time}
                                    </span>
                                </div>
                            </div>
                        </div>
                    ))
                ) : (
                    <div className="p-8 text-center text-muted-foreground text-sm">
                        No notifications
                    </div>
                )}
            </div>

            <div className="p-3 border-t bg-muted/30 text-center">
                <button className="text-xs font-semibold text-[#006666] hover:text-[#004c4c] transition-colors flex items-center justify-center gap-2 w-full py-1" aria-label="Mark all notifications as read">
                    <Check size={12} aria-hidden="true" />
                    Mark all as read
                </button>
            </div>
        </motion.div>
    );
};

export default NotificationPanel;

import React from "react";
import { motion, AnimatePresence } from "motion/react";
import { Bell, X, ArrowRight } from "lucide-react";
import { AppNotification } from "../types";

interface NotificationToastProps {
  notification: AppNotification | null;
  onClose: () => void;
  onViewRequest: (requestId: string) => void;
}

export default function NotificationToast({
  notification,
  onClose,
  onViewRequest
}: NotificationToastProps) {
  return (
    <AnimatePresence>
      {notification && (
        <motion.div
          initial={{ opacity: 0, y: 50, scale: 0.9, x: 20 }}
          animate={{ opacity: 1, y: 0, scale: 1, x: 0 }}
          exit={{ opacity: 0, y: 20, scale: 0.9, transition: { duration: 0.2 } }}
          transition={{ type: "spring", stiffness: 300, damping: 25 }}
          className="fixed bottom-6 right-6 z-50 w-full max-w-sm bg-[#14161d] border border-[#21242f] rounded-xl shadow-2xl overflow-hidden pointer-events-auto"
        >
          {/* Subtle colored top line */}
          <div className="h-1 w-full bg-[#dffe5e]" />

          <div className="p-4 flex gap-3">
            {/* Lime Bell Icon Wrapper */}
            <div className="w-10 h-10 rounded-full bg-[#dffe5e]/10 border border-[#dffe5e]/20 flex items-center justify-center shrink-0 text-[#dffe5e] animate-bounce">
              <Bell size={18} />
            </div>

            {/* Notification Text */}
            <div className="flex-1 min-w-0">
              <h4 className="text-sm font-semibold text-slate-100 tracking-tight">
                {notification.title}
              </h4>
              <p className="text-xs text-slate-400 mt-1 line-clamp-2">
                {notification.message}
              </p>
              
              {/* Action Button */}
              <button
                onClick={() => {
                  onViewRequest(notification.requestId);
                  onClose();
                }}
                className="mt-3 flex items-center gap-1 text-[11px] font-bold text-[#dffe5e] hover:text-[#c9e84b] transition-colors cursor-pointer"
              >
                View Details
                <ArrowRight size={12} />
              </button>
            </div>

            {/* Close Button */}
            <button
              onClick={onClose}
              className="p-1 text-slate-400 hover:text-slate-200 rounded-full hover:bg-slate-800/40 shrink-0 transition-colors self-start cursor-pointer"
            >
              <X size={14} />
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

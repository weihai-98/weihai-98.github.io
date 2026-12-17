'use client';

import { motion } from 'framer-motion';
import { useMessages } from '@/lib/i18n/useMessages';

export interface NewsItem {
    date: string;
    content: string;
}

interface NewsProps {
    items: NewsItem[];
    title?: string;
}

const KaleidoscopeIcon = ({ className }: { className?: string }) => (
    <svg
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        aria-hidden="true"
    >
        <circle cx="12" cy="12" r="10" stroke="#d4a562" strokeWidth="1.2" fill="#f8fafc" />
        <polygon points="12,3 14.5,9.5 12,12 9.5,9.5" fill="#f59e0b" />
        <polygon points="21,12 14.5,14.5 12,12 14.5,9.5" fill="#ec4899" />
        <polygon points="12,21 9.5,14.5 12,12 14.5,14.5" fill="#6366f1" />
        <polygon points="3,12 9.5,9.5 12,12 9.5,14.5" fill="#10b981" />
        <polygon points="18.36,5.64 15.2,10.8 12,12 13.2,8.8" fill="#fb7185" opacity="0.9" />
        <polygon points="18.36,18.36 13.2,15.2 12,12 15.2,13.2" fill="#8b5cf6" opacity="0.9" />
        <polygon points="5.64,18.36 8.8,13.2 12,12 10.8,15.2" fill="#06b6d4" opacity="0.9" />
        <polygon points="5.64,5.64 10.8,8.8 12,12 8.8,10.8" fill="#84cc16" opacity="0.9" />
        <circle cx="12" cy="12" r="2.1" fill="#ffffff" stroke="#d4a562" strokeWidth="1.1" />
    </svg>
);

export default function News({ items, title }: NewsProps) {
    const messages = useMessages();
    const resolvedTitle = title || messages.home.news;

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
        >
            <h2 className="text-2xl font-serif font-bold text-primary mb-4 flex items-center gap-2">
                <span>{resolvedTitle}</span>
                <KaleidoscopeIcon className="w-6 h-6 flex-shrink-0" />
            </h2>
            <div className="space-y-3">
                {items.map((item, index) => (
                    <div key={index} className="flex items-start space-x-3">
                        <span className="text-xs text-neutral-500 mt-1 w-16 flex-shrink-0">{item.date}</span>
                        <p className="text-sm text-neutral-700 dark:text-neutral-300">{item.content}</p>
                    </div>
                ))}
            </div>
        </motion.section>
    );
}

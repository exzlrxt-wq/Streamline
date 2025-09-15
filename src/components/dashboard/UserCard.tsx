'use client';

import { motion } from 'framer-motion';
import { DemoUser } from '@/hooks/useDemoData';

interface UserCardProps {
  user: DemoUser;
  delay?: number;
}

export default function UserCard({ user, delay = 0 }: UserCardProps) {
  const getRoleColor = (role: string) => {
    switch (role) {
      case 'admin':
        return 'text-red-400 bg-red-400/10';
      case 'editor':
        return 'text-blue-400 bg-blue-400/10';
      case 'viewer':
        return 'text-green-400 bg-green-400/10';
      default:
        return 'text-gray-400 bg-gray-400/10';
    }
  };

  const getRoleIcon = (role: string) => {
    switch (role) {
      case 'admin':
        return '👑';
      case 'editor':
        return '✏️';
      case 'viewer':
        return '👁️';
      default:
        return '👤';
    }
  };

  return (
    <motion.div
      className="flex items-center justify-between p-4 bg-cream/5 rounded-lg hover:bg-cream/10 transition-colors"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5, delay }}
      viewport={{ once: true }}
    >
      <div className="flex items-center space-x-3">
        <div className="w-10 h-10 bg-orange-red/20 rounded-full flex items-center justify-center">
          <span className="text-cream font-semibold text-lg">
            {user.name.split(' ').map(n => n[0]).join('')}
          </span>
        </div>
        <div>
          <span className="text-cream font-medium">{user.name}</span>
          <p className="text-cream/60 text-sm">{user.email}</p>
        </div>
      </div>
      <div className="flex items-center space-x-2">
        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getRoleColor(user.role)}`}>
          {getRoleIcon(user.role)} {user.role}
        </span>
        <button className="text-cream/60 hover:text-cream text-sm">[Edit]</button>
        <button className="text-cream/60 hover:text-cream text-sm">[Remove]</button>
      </div>
    </motion.div>
  );
}

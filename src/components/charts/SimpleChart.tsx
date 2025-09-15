'use client';

import { motion } from 'framer-motion';

interface SimpleChartProps {
  data: number[];
  labels: string[];
  color?: string;
  height?: number;
}

export default function SimpleChart({ 
  data, 
  labels, 
  color = '#D95C3B', 
  height = 200 
}: SimpleChartProps) {
  const maxValue = Math.max(...data);
  const minValue = Math.min(...data);
  const range = maxValue - minValue;

  return (
    <div className="w-full" style={{ height }}>
      <div className="flex items-end justify-between h-full space-x-2">
        {data.map((value, index) => {
          const percentage = range > 0 ? ((value - minValue) / range) * 100 : 50;
          
          return (
            <motion.div
              key={index}
              className="flex-1 bg-cream/20 rounded-t"
              style={{
                height: `${Math.max(percentage, 10)}%`,
                backgroundColor: color,
              }}
              initial={{ height: 0 }}
              animate={{ height: `${Math.max(percentage, 10)}%` }}
              transition={{ duration: 0.8, delay: index * 0.1 }}
            />
          );
        })}
      </div>
      <div className="flex justify-between mt-2 text-xs text-cream/60">
        {labels.map((label, index) => (
          <span key={index} className="text-center">
            {label}
          </span>
        ))}
      </div>
    </div>
  );
}

'use client';

import { motion } from 'framer-motion';

export default function SimpleAnimatedBackground() {
  return (
    <div className="absolute inset-0 -z-10 overflow-hidden">
      {/* Static fallback background */}
      <div 
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(26, 46, 31, 0.8) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(47, 79, 79, 0.6) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
          `
        }}
      />
      
      {/* Animated gradient background */}
      <motion.div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(circle at 20% 80%, rgba(26, 46, 31, 0.8) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(47, 79, 79, 0.6) 0%, transparent 50%),
            radial-gradient(circle at 40% 40%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
            linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
          `
        }}
        animate={{
          background: [
            // Green phase
            `
              radial-gradient(circle at 20% 80%, rgba(26, 46, 31, 0.8) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(47, 79, 79, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
              linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
            `,
            // Green hold (linger slightly longer on green)
            `
              radial-gradient(circle at 20% 80%, rgba(26, 46, 31, 0.8) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(47, 79, 79, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
              linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
            `,
            // Green to Orange transition
            `
              radial-gradient(circle at 40% 60%, rgba(45, 74, 50, 0.7) 0%, transparent 50%),
              radial-gradient(circle at 60% 40%, rgba(74, 103, 65, 0.5) 0%, transparent 50%),
              radial-gradient(circle at 60% 20%, rgba(160, 82, 45, 0.4) 0%, transparent 50%),
              linear-gradient(200deg, #1a1a1a 0%, #2D4A32 20%, #2F4F4F 40%, #8B4513 60%, #0f0f0f 80%, #000000 100%)
            `,
            // Orange phase
            `
              radial-gradient(circle at 60% 40%, rgba(74, 107, 107, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 40% 60%, rgba(63, 87, 68, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(212, 196, 168, 0.2) 0%, transparent 50%),
              linear-gradient(270deg, #4A6B6B 0%, #3F5744 20%, #8B4513 40%, #1a1a1a 60%, #0f0f0f 80%, #000000 100%)
            `,
            // Orange to Dark transition
            `
              radial-gradient(circle at 50% 50%, rgba(63, 87, 68, 0.5) 0%, transparent 50%),
              radial-gradient(circle at 30% 70%, rgba(26, 46, 31, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
              linear-gradient(315deg, #3F5744 0%, #1a2e1f 20%, #2F4F4F 40%, #8B4513 60%, #0f0f0f 80%, #000000 100%)
            `,
            // Dark phase
            `
              radial-gradient(circle at 50% 50%, rgba(26, 46, 31, 0.3) 0%, transparent 50%),
              radial-gradient(circle at 20% 80%, rgba(47, 79, 79, 0.2) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(63, 87, 68, 0.2) 0%, transparent 50%),
              linear-gradient(45deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
            `,
            // Dark to Green transition
            `
              radial-gradient(circle at 30% 70%, rgba(26, 46, 31, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 70% 30%, rgba(47, 79, 79, 0.4) 0%, transparent 50%),
              radial-gradient(circle at 50% 50%, rgba(45, 74, 50, 0.3) 0%, transparent 50%),
              linear-gradient(90deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
            `,
            // Back to start (seamless loop)
            `
              radial-gradient(circle at 20% 80%, rgba(26, 46, 31, 0.8) 0%, transparent 50%),
              radial-gradient(circle at 80% 20%, rgba(47, 79, 79, 0.6) 0%, transparent 50%),
              radial-gradient(circle at 40% 40%, rgba(139, 69, 19, 0.3) 0%, transparent 50%),
              linear-gradient(135deg, #0f0f0f 0%, #1a1a1a 20%, #1a2e1f 35%, #2F4F4F 50%, #1B3A3A 65%, #0f0f0f 80%, #000000 100%)
            `
          ]
        }}
        transition={{
          duration: 60,
          repeat: Infinity,
          ease: 'linear',
          // Added an early green hold and redistributed timing so green lingers slightly longer
          // and transitions from orange back to green are smoother
          times: [0, 0.1, 0.25, 0.4, 0.62, 0.82, 0.94, 1]
        }}
      />

      {/* Floating particles with dark theme shades */}
      {Array.from({ length: 30 }).map((_, i) => {
        const positions = [
          { left: '10%', top: '20%' }, { left: '80%', top: '15%' }, { left: '30%', top: '60%' },
          { left: '70%', top: '40%' }, { left: '20%', top: '80%' }, { left: '90%', top: '70%' },
          { left: '50%', top: '10%' }, { left: '15%', top: '50%' }, { left: '85%', top: '30%' },
          { left: '40%', top: '90%' }, { left: '60%', top: '25%' }, { left: '25%', top: '35%' },
          { left: '75%', top: '85%' }, { left: '5%', top: '75%' }, { left: '95%', top: '5%' },
          { left: '35%', top: '45%' }, { left: '65%', top: '55%' }, { left: '45%', top: '15%' },
          { left: '55%', top: '75%' }, { left: '12%', top: '65%' }, { left: '88%', top: '45%' },
          { left: '22%', top: '25%' }, { left: '78%', top: '65%' }, { left: '38%', top: '35%' },
          { left: '62%', top: '85%' }, { left: '8%', top: '85%' }, { left: '92%', top: '15%' },
          { left: '18%', top: '95%' }, { left: '82%', top: '55%' }, { left: '48%', top: '5%' }
        ];
        const pos = positions[i] || { left: '50%', top: '50%' };
        
        return (
          <motion.div
            key={i}
            className="absolute w-1 h-1 rounded-full"
            style={{
              left: pos.left,
              top: pos.top,
              backgroundColor: i % 5 === 0 ? '#1a2e1f' : i % 5 === 1 ? '#2D4A32' : i % 5 === 2 ? '#4A6741' : i % 5 === 3 ? '#2F4F4F' : '#8B4513',
            }}
            animate={{
              y: [0, -50, 0],
              x: [0, (i % 2 === 0 ? 1 : -1) * 10, 0],
              opacity: [0.1, 0.6, 0.1],
              scale: [0.5, 1.5, 0.5],
            }}
            transition={{
              duration: 4 + (i % 3),
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}
      
      {/* Tiny orb-like fractals */}
      {Array.from({ length: 20 }).map((_, i) => {
        const orbPositions = [
          { left: '15%', top: '25%', size: 6 }, { left: '85%', top: '20%', size: 8 }, { left: '35%', top: '70%', size: 5 },
          { left: '75%', top: '45%', size: 7 }, { left: '25%', top: '85%', size: 6 }, { left: '90%', top: '75%', size: 5 },
          { left: '55%', top: '15%', size: 8 }, { left: '20%', top: '55%', size: 6 }, { left: '80%', top: '35%', size: 7 },
          { left: '45%', top: '90%', size: 5 }, { left: '65%', top: '30%', size: 6 }, { left: '30%', top: '40%', size: 8 },
          { left: '70%', top: '80%', size: 5 }, { left: '10%', top: '80%', size: 7 }, { left: '95%', top: '10%', size: 6 },
          { left: '40%', top: '50%', size: 5 }, { left: '60%', top: '60%', size: 8 }, { left: '50%', top: '20%', size: 6 },
          { left: '15%', top: '70%', size: 7 }, { left: '85%', top: '50%', size: 5 }
        ];
        const orb = orbPositions[i] || { left: '50%', top: '50%', size: 6 };
        
        return (
          <motion.div
            key={`orb-${i}`}
            className="absolute rounded-full"
            style={{
              width: `${orb.size}px`,
              height: `${orb.size}px`,
              left: orb.left,
              top: orb.top,
              background: i % 6 === 0 
                ? 'radial-gradient(circle, rgba(45, 74, 50, 0.8) 0%, rgba(45, 74, 50, 0.2) 70%, transparent 100%)'
                : i % 6 === 1
                ? 'radial-gradient(circle, rgba(74, 103, 65, 0.8) 0%, rgba(74, 103, 65, 0.2) 70%, transparent 100%)'
                : i % 6 === 2
                ? 'radial-gradient(circle, rgba(26, 46, 31, 0.8) 0%, rgba(26, 46, 31, 0.2) 70%, transparent 100%)'
                : i % 6 === 3
                ? 'radial-gradient(circle, rgba(63, 87, 68, 0.8) 0%, rgba(63, 87, 68, 0.2) 70%, transparent 100%)'
                : i % 6 === 4
                ? 'radial-gradient(circle, rgba(47, 79, 79, 0.8) 0%, rgba(47, 79, 79, 0.2) 70%, transparent 100%)'
                : 'radial-gradient(circle, rgba(139, 69, 19, 0.8) 0%, rgba(139, 69, 19, 0.2) 70%, transparent 100%)',
            boxShadow: i % 6 === 0 
              ? '0 0 20px rgba(45, 74, 50, 0.4)'
              : i % 6 === 1
              ? '0 0 20px rgba(74, 103, 65, 0.4)'
              : i % 6 === 2
              ? '0 0 20px rgba(26, 46, 31, 0.4)'
              : i % 6 === 3
              ? '0 0 20px rgba(63, 87, 68, 0.4)'
              : i % 6 === 4
              ? '0 0 20px rgba(47, 79, 79, 0.4)'
              : '0 0 20px rgba(139, 69, 19, 0.4)'
            }}
            animate={{
              x: [0, (i % 2 === 0 ? 1 : -1) * 30, 0],
              y: [0, (i % 3 === 0 ? 1 : -1) * 20, 0],
              scale: [0.5, 1.2, 0.5],
              opacity: [0.3, 0.9, 0.3],
              rotate: [0, 360, 0],
            }}
            transition={{
              duration: 8 + (i % 5),
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          />
        );
      })}

      {/* Larger floating orbs for depth */}
      {Array.from({ length: 8 }).map((_, i) => (
        <motion.div
          key={`large-orb-${i}`}
          className="absolute rounded-full blur-sm"
          style={{
            width: `${(i % 3) * 20 + 20}px`,
            height: `${(i % 3) * 20 + 20}px`,
            left: `${(i * 13) % 100}%`,
            top: `${(i * 17) % 100}%`,
            background: i % 5 === 0 
              ? 'radial-gradient(circle, rgba(45, 74, 50, 0.3) 0%, rgba(45, 74, 50, 0.1) 50%, transparent 100%)'
              : i % 5 === 1
              ? 'radial-gradient(circle, rgba(74, 103, 65, 0.3) 0%, rgba(74, 103, 65, 0.1) 50%, transparent 100%)'
              : i % 5 === 2
              ? 'radial-gradient(circle, rgba(26, 46, 31, 0.3) 0%, rgba(26, 46, 31, 0.1) 50%, transparent 100%)'
              : i % 5 === 3
              ? 'radial-gradient(circle, rgba(47, 79, 79, 0.3) 0%, rgba(47, 79, 79, 0.1) 50%, transparent 100%)'
              : 'radial-gradient(circle, rgba(139, 69, 19, 0.3) 0%, rgba(139, 69, 19, 0.1) 50%, transparent 100%)',
          }}
          animate={{
            x: [0, (i % 2 === 0 ? 1 : -1) * 100, 0],
            y: [0, (i % 3 === 0 ? 1 : -1) * 80, 0],
            scale: [0.8, 1.5, 0.8],
            opacity: [0.2, 0.6, 0.2],
            rotate: [0, 180, 360],
          }}
          transition={{
            duration: 15 + (i % 4) * 3,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
        />
      ))}

      {/* Textured overlay */}
      <motion.div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `
            radial-gradient(circle at 25% 25%, rgba(255,255,255,0.1) 1px, transparent 1px),
            radial-gradient(circle at 75% 75%, rgba(255,255,255,0.05) 1px, transparent 1px)
          `,
          backgroundSize: '50px 50px, 30px 30px'
        }}
        animate={{
          opacity: [0.05, 0.15, 0.05],
        }}
        transition={{
          duration: 8,
          repeat: Infinity,
          ease: 'easeInOut',
        }}
      />
    </div>
  );
}

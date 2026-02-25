// Dock.js - macOS style dock component
import { useState, useRef, useCallback } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { useStore } from '../store';
import './Dock.css';

const DockItem = ({ icon, label, onDragStart, type, mouseX }) => {
  const theme = useStore((state) => state.theme);
  const isDark = theme === 'dark';
  const ref = useRef(null);
  const [isHovered, setIsHovered] = useState(false);

  const distance = useTransform(mouseX, (val) => {
    const bounds = ref.current?.getBoundingClientRect() ?? { x: 0, width: 0 };
    return val - bounds.x - bounds.width / 2;
  });

  const widthSync = useTransform(distance, [-200, 0, 200], [50, 70, 50]);
  const width = useSpring(widthSync, { 
    mass: 0.1, 
    stiffness: 200, 
    damping: 15 
  });

  const handleMouseLeave = () => {
    setIsHovered(false);
  };

  return (
    <motion.div
      ref={ref}
      className="dock-item"
      style={{
        width,
        height: width,
        minWidth: 50,
        minHeight: 50,
        backgroundColor: isDark ? 'rgba(255, 20, 147, 0.25)' : 'rgba(255, 182, 193, 0.4)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        border: isDark ? '1px solid rgba(255, 20, 147, 0.4)' : '1px solid rgba(255, 105, 180, 0.3)',
        transformOrigin: 'center center',
        opacity: isHovered ? 1 : 0.8,
        transition: 'opacity 0.2s ease',
      }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onDragStart={(e) => {
        onDragStart(e, type);
        e.dataTransfer.effectAllowed = 'move';
      }}
      onDragEnd={(e) => {
        e.currentTarget.style.cursor = 'grab';
      }}
      draggable
      whileHover={{
        scale: 1.05,
        y: -2,
      }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
    >
      <div className="dock-icon" style={{ 
        color: isDark ? '#fff' : '#1C2536', 
        fontSize: '20px',
        padding: '12px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        width: '100%',
        height: '100%',
        boxSizing: 'border-box'
      }}>
        {typeof icon === 'string' && icon.startsWith('/') ? (
          <img 
            src={icon} 
            alt={label}
            style={{ 
              width: '100%', 
              height: '100%', 
              objectFit: 'contain',
              maxWidth: '100%',
              maxHeight: '100%'
            }}
          />
        ) : (
          icon
        )}
      </div>
      {isHovered && (
        <motion.div
          className="dock-label"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 10 }}
          style={{
            backgroundColor: isDark ? 'rgba(26, 26, 46, 0.95)' : 'rgba(255, 255, 255, 0.95)',
            border: isDark ? '1px solid rgba(132, 0, 255, 0.4)' : '1px solid rgba(132, 0, 255, 0.2)',
            color: isDark ? '#fff' : '#1C2536',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
        >
          {label}
        </motion.div>
      )}
    </motion.div>
  );
};

export const Dock = ({ items }) => {
  const theme = useStore((state) => state.theme);
  const isDark = theme === 'dark';
  const mouseX = useMotionValue(Infinity);

  const handleMouseMove = useCallback((e) => {
    mouseX.set(e.clientX);
  }, [mouseX]);

  const handleMouseLeave = useCallback(() => {
    mouseX.set(Infinity);
  }, [mouseX]);

  return (
    <div
      className="dock-outer"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      <motion.div
        className="dock-panel"
        style={{
          position: 'relative',
          backgroundColor: isDark ? 'rgba(26, 26, 46, 0.7)' : 'rgba(255, 255, 255, 0.7)',
          backdropFilter: 'blur(10px)',
          WebkitBackdropFilter: 'blur(10px)',
          border: isDark ? '1px solid rgba(132, 0, 255, 0.4)' : '1px solid rgba(132, 0, 255, 0.2)',
        }}
      >
        {items.map((item, index) => (
          <DockItem
            key={index}
            label={item.label}
            icon={item.icon}
            onDragStart={item.onDragStart}
            type={item.type}
            mouseX={mouseX}
          />
        ))}
      </motion.div>
    </div>
  );
};

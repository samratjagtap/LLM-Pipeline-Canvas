import { useState, useEffect, useRef, useCallback } from 'react';
import { Handle, Position, useUpdateNodeInternals } from 'reactflow';
import { useStore } from '../store';

const NodeField = ({ field, id, data, onChange, onDynamicHandles, onSizeChange, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  const getDefaultValue = () => {
    if (data?.[field.key] !== undefined) {
      return data[field.key];
    }
    if (field.defaultValue !== undefined) {
      return typeof field.defaultValue === 'function' 
        ? field.defaultValue(id) 
        : field.defaultValue;
    }
    return '';
  };

  const [value, setValue] = useState(getDefaultValue());

  useEffect(() => {
    if (data?.[field.key] !== undefined && data[field.key] !== value) {
      setValue(data[field.key]);
    }
  }, [data, field.key]);

  const handleChange = (e) => {
    const newValue = e.target.value;
    setValue(newValue);
    onChange?.(id, field.key, newValue);
  };

  if (field.type === 'text') {
    return (
      <div style={{ display: 'block', marginBottom: '10px', width: '100%' }}>
        <input 
          type="text" 
          value={value} 
          onChange={handleChange}
          placeholder={field.label}
          style={{ 
            width: '100%',
            backgroundColor: isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 12px',
            color: isDark ? '#fff' : '#1C2536',
            outline: 'none',
            fontSize: '15px',
            fontWeight: '400',
            boxSizing: 'border-box',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.35)' : 'rgba(132, 0, 255, 0.25)';
          }}
          onBlur={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)';
          }}
        />
      </div>
    );
  }

  if (field.type === 'select') {
    return (
      <div style={{ display: 'block', marginBottom: '10px', width: '100%' }}>
        <select 
          value={value} 
          onChange={handleChange} 
          className="node-select"
          style={{ 
            width: '100%',
            backgroundColor: isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)',
            border: isDark ? '0px solid rgba(132, 0, 255, 0.07)' : '1px solid rgba(132, 0, 255, 0.3)',
            borderRadius: '10px',
            padding: '10px 36px 10px 12px',
            color: isDark ? '#fff' : '#1C2536',
            outline: 'none',
            fontSize: '15px',
            fontWeight: '500',
            boxSizing: 'border-box',
            cursor: 'pointer',
            appearance: 'none',
            backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='12' height='12' viewBox='0 0 12 12'%3E%3Cpath fill='${isDark ? '%23ffffff' : '%231C2536'}' d='M6 9L1 4h10z'/%3E%3C/svg%3E")`,
            backgroundRepeat: 'no-repeat',
            backgroundPosition: 'right 12px center',
            transition: 'all 0.2s ease',
            backdropFilter: 'blur(10px)',
            WebkitBackdropFilter: 'blur(10px)',
          }}
          onFocus={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.4)' : 'rgba(132, 0, 255, 0.3)';
            e.target.style.borderColor = isDark ? 'rgba(132, 0, 255, 0.6)' : 'rgba(132, 0, 255, 0.5)';
            e.target.style.opacity = '1';
          }}
          onBlur={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)';
            e.target.style.borderColor = isDark ? 'rgba(132, 0, 255, 0.4)' : 'rgba(132, 0, 255, 0.3)';
            e.target.style.opacity = '0.9';
          }}
          onMouseEnter={(e) => {
            e.target.style.opacity = '1';
          }}
          onMouseLeave={(e) => {
            if (document.activeElement !== e.target) {
              e.target.style.opacity = '0.9';
            }
          }}
        >
          {field.options.map(opt => (
            <option key={opt} value={opt} style={{ backgroundColor: isDark ? '#1a1a2e' : '#fff', color: isDark ? '#fff' : '#1C2536' }}>{opt}</option>
          ))}
        </select>
      </div>
    );
  }

  if (field.type === 'textarea') {
    return (
      <div style={{ display: 'block', marginBottom: '10px', width: '100%' }}>
        <textarea 
          value={value} 
          onChange={handleChange}
          placeholder={field.label}
          style={{ 
            width: '100%',
            minHeight: '60px',
            backgroundColor: isDark ? 'rgba(60, 60, 70, 0.6)' : 'rgba(240, 240, 245, 0.8)',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 12px',
            color: isDark ? '#fff' : '#1C2536',
            outline: 'none',
            fontSize: '15px',
            fontWeight: '400',
            boxSizing: 'border-box',
            resize: 'vertical',
            fontFamily: 'inherit',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(70, 70, 80, 0.8)' : 'rgba(250, 250, 255, 0.95)';
            e.target.style.opacity = '1';
          }}
          onBlur={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(60, 60, 70, 0.6)' : 'rgba(240, 240, 245, 0.8)';
            e.target.style.opacity = '0.9';
          }}
        />
      </div>
    );
  }

  if (field.type === 'number') {
    return (
      <div style={{ display: 'block', marginBottom: '10px', width: '100%' }}>
        <input 
          type="number" 
          value={value} 
          onChange={handleChange}
          placeholder={field.label}
          style={{ 
            width: '100%',
            backgroundColor: isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)',
            border: 'none',
            borderRadius: '8px',
            padding: '10px 12px',
            color: isDark ? '#fff' : '#1C2536',
            outline: 'none',
            fontSize: '15px',
            fontWeight: '400',
            boxSizing: 'border-box',
            transition: 'all 0.2s ease'
          }}
          onFocus={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.35)' : 'rgba(132, 0, 255, 0.25)';
          }}
          onBlur={(e) => {
            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.25)' : 'rgba(132, 0, 255, 0.15)';
          }}
        />
      </div>
    );
  }

  if (field.type === 'custom' || field.render) {
    return field.render({ 
      value, 
      onChange: handleChange, 
      id, 
      data,
      onDynamicHandles,
      onSizeChange,
      theme
    });
  }

  return null;
};

export const BaseNode = ({ id, data, config }) => {
  const updateNodeField = useStore((state) => state.updateNodeField);
  const updateNodeSize = useStore((state) => state.updateNodeSize);
  const theme = useStore((state) => state.theme);
  const updateNodeInternals = useUpdateNodeInternals();
  const nodeRef = useRef(null);
  const contentRef = useRef(null);
  const [dynamicHandles, setDynamicHandles] = useState([]);
  const [nodeSize, setNodeSize] = useState(null);

  const {
    title,
    handles = [],
    fields = [],
    content,
    styles = {},
    customContent,
  } = config;

  const defaultStyles = {
    width: 280, 
    minWidth: 280,
    maxWidth: 280,
    minHeight: 100,
    height: 100,
    position: 'relative',
    ...styles
  };

  const handleFieldChange = (nodeId, fieldName, fieldValue) => {
    updateNodeField(nodeId, fieldName, fieldValue);
  };

  const handleDynamicHandles = useCallback((handles) => {
    setDynamicHandles(prevHandles => {
      const newHandles = handles || [];
      if (JSON.stringify(prevHandles) === JSON.stringify(newHandles)) {
        return prevHandles;
      }
      return newHandles;
    });
  }, []);

  const sizeRef = useRef({ width: 0, height: 0 });
  
  const handleSizeChange = useCallback((width, height) => {
    if (width && height) {
      if (sizeRef.current.width !== width || sizeRef.current.height !== height) {
        sizeRef.current = { width, height };
        setNodeSize({ width, height });
        updateNodeSize(id, width, height);
      }
    }
  }, [id, updateNodeSize]);

  useEffect(() => {
    let timeoutId;
    let resizeObserver;
    let isUpdating = false;

    const updateSize = () => {
      if (isUpdating || !contentRef.current || !nodeRef.current) return;
      
      isUpdating = true;
      
      const fixedWidth = 280;
      const scrollHeight = contentRef.current.scrollHeight;
      const padding = 40;
      const titleHeight = 35;
      const minHeight = 100;
      
      const newHeight = Math.max(minHeight, scrollHeight + titleHeight + padding);
      const heightDiff = Math.abs(sizeRef.current.height - newHeight);
      
      if (heightDiff > 5) {
        sizeRef.current = { width: fixedWidth, height: newHeight };
        setNodeSize({ width: fixedWidth, height: newHeight });
        updateNodeSize(id, fixedWidth, newHeight);
      }
      
      isUpdating = false;
    };

    timeoutId = setTimeout(() => {
      updateSize();
    }, 100);

    if (contentRef.current) {
      resizeObserver = new ResizeObserver(() => {
        clearTimeout(timeoutId);
        timeoutId = setTimeout(updateSize, 100);
      });
      resizeObserver.observe(contentRef.current);
    }
    
    return () => {
      clearTimeout(timeoutId);
      if (resizeObserver) {
        resizeObserver.disconnect();
      }
    };
  }, [id, updateNodeSize, fields.length, content, customContent, dynamicHandles.length]);

  const staticLeftHandles = handles.filter(h => h.position === Position.Left);
  const staticRightHandles = handles.filter(h => h.position === Position.Right);
  const dynamicLeftHandles = dynamicHandles.filter(h => h.position === Position.Left);
  const dynamicRightHandles = dynamicHandles.filter(h => h.position === Position.Right);
  
  const allLeftHandles = [...staticLeftHandles, ...dynamicLeftHandles];
  const allRightHandles = [...staticRightHandles, ...dynamicRightHandles];

  const currentStyles = {
    ...defaultStyles,
    ...(nodeSize && { 
      width: nodeSize.width, 
      height: nodeSize.height
    })
  };

  const handleMouseMove = useCallback((e) => {
    if (nodeRef.current) {
      const rect = nodeRef.current.getBoundingClientRect();
      const x = ((e.clientX - rect.left) / rect.width) * 100;
      const y = ((e.clientY - rect.top) / rect.height) * 100;
      
      nodeRef.current.style.setProperty('--glow-x', `${x}%`);
      nodeRef.current.style.setProperty('--glow-y', `${y}%`);
      nodeRef.current.style.setProperty('--glow-intensity', '1');
    }
  }, []);

  const handleMouseEnter = useCallback(() => {
    if (nodeRef.current) {
      nodeRef.current.style.opacity = '1';
    }
  }, []);

  const handleMouseLeave = useCallback(() => {
    if (nodeRef.current) {
      nodeRef.current.style.opacity = '0.95';
      nodeRef.current.style.setProperty('--glow-intensity', '0');
    }
  }, []);
  
  useEffect(() => {
    if (nodeRef.current) {
      nodeRef.current.style.pointerEvents = 'auto';
      nodeRef.current.style.setProperty('--glow-x', '50%');
      nodeRef.current.style.setProperty('--glow-y', '50%');
      nodeRef.current.style.setProperty('--glow-intensity', '0');
      nodeRef.current.style.setProperty('--glow-radius', '200px');
    }
  }, []);

  useEffect(() => {
    if (dynamicHandles.length > 0) {
      requestAnimationFrame(() => {
        updateNodeInternals(id);
      });
    }
  }, [dynamicHandles, id, updateNodeInternals]);

  const isDark = theme === 'dark';
  
  return (
    <div 
      ref={nodeRef}
      className={`magic-bento-card ${isDark ? 'magic-bento-card--dark' : 'magic-bento-card--light'} magic-bento-card--border-glow`}
      style={{
        ...currentStyles,
        borderRadius: '20px',
        padding: '1.25em',
        position: 'relative',
        minWidth: '200px',
        minHeight: '80px',
        overflow: 'visible',
        border: 'none',
        background: 'none',
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {allLeftHandles.map((handle, index) => (
        <Handle
          key={`left-${handle.id}-${index}`}
          type={handle.type || 'target'}
          position={Position.Left}
          id={handle.id}
          style={{
            ...handle.style,
            width: '14px',
            height: '14px',
            border: '2px solid',
            borderColor: isDark ? 'rgba(132, 0, 255, 0.8)' : 'rgba(132, 0, 255, 0.6)',
            backgroundColor: isDark ? 'rgba(132, 0, 255, 0.3)' : 'rgba(255, 255, 255, 0.9)',
            zIndex: 1000,
            pointerEvents: 'auto',
            cursor: 'crosshair'
          }}
        />
      ))}

      <div 
        className="magic-bento-card__header" 
        style={{ 
          backgroundColor: isDark ? 'rgba(132, 0, 255, 0.3)' : 'rgba(132, 0, 255, 0.2)',
          margin: '-1.25em -1.25em 12px -1.25em',
          padding: '12px 16px',
          borderRadius: '20px 20px 0 0',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          fontWeight: 'bold',
          fontSize: '18px',
          letterSpacing: '0.3px'
        }}
      >
        <span className="magic-bento-card__title" style={{ color: isDark ? '#fff' : '#1C2536' }}>{title}</span>
      </div>

      <div 
        ref={contentRef} 
        className="magic-bento-card__content" 
        style={{ 
          color: isDark ? '#fff' : '#1C2536',
          width: '100%',
          maxWidth: '100%',
          overflow: 'visible',
          wordWrap: 'break-word',
          marginTop: '4px'
        }}
      >
        {fields.map(field => (
          <NodeField
            key={field.key}
            field={field}
            id={id}
            data={data}
            onChange={handleFieldChange}
            onDynamicHandles={handleDynamicHandles}
            onSizeChange={handleSizeChange}
            theme={theme}
          />
        ))}
        {content && <div style={{ marginTop: '8px', color: isDark ? '#fff' : '#1C2536' }}>{content}</div>}
        {customContent && customContent({ id, data })}
      </div>

      {allRightHandles.map((handle, index) => (
        <Handle
          key={`right-${handle.id}-${index}`}
          type={handle.type || 'source'}
          position={Position.Right}
          id={handle.id}
          style={{
            ...handle.style,
            width: '10px',
            height: '10px',
            border: '2px solid',
            borderColor: isDark ? 'rgba(132, 0, 255, 0.8)' : 'rgba(132, 0, 255, 0.6)',
            backgroundColor: isDark ? 'rgba(132, 0, 255, 0.3)' : 'rgba(255, 255, 255, 0.9)',
            zIndex: 1000,
            pointerEvents: 'auto',
            cursor: 'crosshair'
          }}
        />
      ))}
    </div>
  );
};
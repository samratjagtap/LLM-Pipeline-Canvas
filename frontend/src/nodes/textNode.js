import { useState, useEffect, useRef } from 'react';
import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const isValidVariableName = (name) => {
  if (!name || name.trim() === '') return false;
  const jsVarRegex = /^[a-zA-Z_$][a-zA-Z0-9_$]*$/;
  return jsVarRegex.test(name.trim());
};

// Parse variables from text (format: {{variableName}})
const parseVariables = (text) => {
  if (!text) return [];
  const regex = /\{\{([^}]+)\}\}/g;
  const variables = [];
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    const varName = match[1].trim();
    if (isValidVariableName(varName)) {
      variables.push(varName);
    }
  }
  
  return [...new Set(variables)];
};

const parseTextSegments = (text) => {
  if (!text) return [];
  const segments = [];
  const regex = /\{\{([^}]+)\}\}/g;
  let lastIndex = 0;
  let match;
  
  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      segments.push({
        type: 'text',
        content: text.substring(lastIndex, match.index)
      });
    }
    
    const varName = match[1].trim();
    if (isValidVariableName(varName)) {
      segments.push({
        type: 'variable',
        content: varName,
        fullMatch: match[0]
      });
    } else {
      segments.push({
        type: 'text',
        content: match[0]
      });
    }
    
    lastIndex = regex.lastIndex;
  }
  
  if (lastIndex < text.length) {
    segments.push({
      type: 'text',
      content: text.substring(lastIndex)
    });
  }
  
  return segments;
};

const TextFieldRenderer = ({ value, onChange, id, data, onDynamicHandles, onSizeChange, theme = 'dark' }) => {
  const isDark = theme === 'dark';
  const textareaRef = useRef(null);
  const containerRef = useRef(null);
  const [variables, setVariables] = useState([]);
  const [isFocused, setIsFocused] = useState(false);
  const [fieldHeight, setFieldHeight] = useState(60);
  const lastSizeRef = useRef({ width: 0, height: 0 });
  const lastHandlesRef = useRef(null);

  useEffect(() => {
    const parsedVars = parseVariables(value || '');
    setVariables(prevVars => {
      const varsStr = JSON.stringify(parsedVars.sort());
      const prevStr = JSON.stringify(prevVars.sort());
      if (varsStr === prevStr) {
        return prevVars;
      }
      return parsedVars;
    });
  }, [value]);

  useEffect(() => {
    const calculateHeight = () => {
      const minHeight = 60;
      const tempTextarea = document.createElement('textarea');
      tempTextarea.style.cssText = `
        position: absolute;
        visibility: hidden;
        width: 280px;
        padding: 10px 12px;
        font-family: inherit;
        font-size: 15px;
        font-weight: 400;
        line-height: 1.5;
        box-sizing: border-box;
        white-space: pre-wrap;
        word-wrap: break-word;
        overflow-wrap: break-word;
      `;
      tempTextarea.value = value || '';
      document.body.appendChild(tempTextarea);
      const scrollHeight = tempTextarea.scrollHeight;
      document.body.removeChild(tempTextarea);
      return Math.max(minHeight, scrollHeight);
    };

    const newHeight = calculateHeight();
    setFieldHeight(newHeight);
    
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${newHeight}px`;
    }
    
    const padding = 40;
    const titleHeight = 35;
    const labelHeight = 24;
    const hintTextHeight = 18;
    const fixedWidth = 280;
    
    const newWidth = fixedWidth;
    const newTotalHeight = titleHeight + labelHeight + newHeight + hintTextHeight + padding;
    
    if (lastSizeRef.current.width !== newWidth || lastSizeRef.current.height !== newTotalHeight) {
      lastSizeRef.current = { width: newWidth, height: newTotalHeight };
      onSizeChange?.(newWidth, newTotalHeight);
    }
    
    const parsedVars = parseVariables(value || '');
    
    if (parsedVars.length === 0) {
      const emptyHandles = [];
      const emptyHandlesStr = JSON.stringify(emptyHandles);
      const lastHandlesStr = JSON.stringify(lastHandlesRef.current);
      if (lastHandlesStr !== emptyHandlesStr) {
        lastHandlesRef.current = emptyHandles;
        onDynamicHandles?.(emptyHandles);
      }
    } else {
      const marginTop = 8;
      const handleSpacing = 26;
      const labelStart = titleHeight + labelHeight + newHeight + hintTextHeight + marginTop;
      
      const handles = parsedVars.map((varName, index) => ({
        id: varName,
        type: 'target',
        position: Position.Left,
        style: { 
          top: `${labelStart + index * handleSpacing + 12}px`
        }
      }));
      
      const handlesStr = JSON.stringify(handles);
      const lastHandlesStr = JSON.stringify(lastHandlesRef.current);
      if (lastHandlesStr !== handlesStr) {
        lastHandlesRef.current = handles;
        onDynamicHandles?.(handles);
      }
    }
  }, [value, onSizeChange, onDynamicHandles]);

  const handleInput = (e) => {
    const plainText = e.target.value || '';
    onChange({ target: { value: plainText } });
  };

  const displayValue = value || '';
  const segments = parseTextSegments(displayValue);

  const baseFieldStyle = {
    width: '100%',
    height: `${fieldHeight}px`,
    minHeight: '60px',
    padding: '10px 12px',
    border: 'none',
    borderRadius: '8px',
    fontFamily: 'inherit',
    fontSize: '15px',
    fontWeight: '400',
    lineHeight: '1.5',
    boxSizing: 'border-box',
    backgroundColor: isDark ? 'rgba(60, 60, 70, 0.6)' : 'rgba(240, 240, 245, 0.8)',
    color: isDark ? '#fff' : '#1C2536',
    outline: 'none',
    transition: 'all 0.2s ease'
  };

  return (
    <div ref={containerRef} style={{ width: '100%' }}>
      <div style={{ position: 'relative', width: '100%', marginBottom: '10px' }}>
        {isFocused ? (
          <textarea
            ref={textareaRef}
            value={displayValue}
            onChange={handleInput}
            placeholder="Enter text..."
            style={{
              ...baseFieldStyle,
              resize: 'none',
              overflow: 'hidden',
              backgroundColor: isDark ? 'rgba(70, 70, 80, 0.8)' : 'rgba(250, 250, 255, 0.95)',
              opacity: '1'
            }}
            onBlur={(e) => {
              setIsFocused(false);
            }}
            autoFocus
          />
        ) : (
          <div
            onClick={() => {
              setIsFocused(true);
              setTimeout(() => {
                if (textareaRef.current) {
                  textareaRef.current.focus();
                }
              }, 0);
            }}
            style={{
              ...baseFieldStyle,
              whiteSpace: 'pre-wrap',
              wordWrap: 'break-word',
              overflowWrap: 'break-word',
              overflow: 'hidden',
              cursor: 'text',
              opacity: '0.9'
            }}
          >
            {segments.length === 0 ? (
              <span style={{ opacity: 0.5 }}>Enter text...</span>
            ) : (
              segments.map((seg, index) => {
                if (seg.type === 'variable') {
                  return (
                    <span
                      key={`var-${index}`}
                      style={{
                        display: 'inline-flex',
                        alignItems: 'center',
                        backgroundColor: isDark ? 'rgba(132, 0, 255, 0.3)' : 'rgba(132, 0, 255, 0.2)',
                        color: isDark ? '#ffffff' : '#1C2536',
                        fontWeight: 'bold',
                        padding: '3px 8px',
                        borderRadius: '6px',
                        margin: '0 1px',
                        userSelect: 'none',
                        border: isDark ? '1px solid rgba(132, 0, 255, 0.4)' : '1px solid rgba(132, 0, 255, 0.3)'
                      }}
                    >
                      {seg.content}
                    </span>
                  );
                }
                return <span key={`text-${index}`}>{seg.content}</span>;
              })
            )}
          </div>
        )}
      </div>
      
      <div style={{ 
        marginTop: '4px', 
        marginBottom: '8px',
        fontSize: '13px', 
        fontWeight: '400',
        color: isDark ? 'rgba(255, 255, 255, 0.6)' : 'rgba(28, 37, 54, 0.7)',
        fontStyle: 'italic'
      }}>
        Tip: Use {'{{variableName}}'} to create input variables (e.g., {'{{input}}'}, {'{{name}}'})
      </div>
    </div>
  );
};

const textConfig = {
  title: "Text",
  handles: [
    { type: "source", position: Position.Right, id: "output" }
  ],
  fields: [
    { 
      type: "custom",
      label: "Text", 
      key: "text", 
      defaultValue: "",
      render: TextFieldRenderer
    }
  ]
};

export const TextNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={textConfig} />
);

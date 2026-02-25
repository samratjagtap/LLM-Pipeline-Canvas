
import { useStore } from './store';

export const DraggableNode = ({ type, label }) => {
    const theme = useStore((state) => state.theme);
    const isDark = theme === 'dark';
    
    const onDragStart = (event, nodeType) => {
      const appData = { nodeType }
      event.target.style.cursor = 'grabbing';
      event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
      event.dataTransfer.effectAllowed = 'move';
    };
  
    return (
      <div
        className={type}
        onDragStart={(event) => onDragStart(event, type)}
        onDragEnd={(event) => (event.target.style.cursor = 'grab')}
        style={{ 
          cursor: 'grab', 
          minWidth: '80px', 
          height: '60px',
          display: 'flex', 
          alignItems: 'center', 
          borderRadius: '8px',
          backgroundColor: isDark ? '#1C2536' : '#6366f1',
          border: isDark ? '1px solid #392e4e' : '1px solid rgba(99, 102, 241, 0.3)',
          justifyContent: 'center', 
          flexDirection: 'column',
          transition: 'all 0.2s',
          boxShadow: isDark ? '0 2px 4px rgba(0, 0, 0, 0.2)' : '0 2px 4px rgba(0, 0, 0, 0.1)'
        }} 
        draggable
        onMouseEnter={(e) => {
          e.currentTarget.style.transform = 'translateY(-2px)';
          e.currentTarget.style.boxShadow = isDark 
            ? '0 4px 8px rgba(0, 0, 0, 0.3)' 
            : '0 4px 8px rgba(99, 102, 241, 0.3)';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.transform = 'translateY(0)';
          e.currentTarget.style.boxShadow = isDark 
            ? '0 2px 4px rgba(0, 0, 0, 0.2)' 
            : '0 2px 4px rgba(0, 0, 0, 0.1)';
        }}
      >
          <span style={{ color: '#fff', fontWeight: '500' }}>{label}</span>
      </div>
    );
  };
  
import { PipelineToolbar } from './toolbar';
import { PipelineUI } from './ui';
import { useStore } from './store';

function App() {
  const theme = useStore((state) => state.theme);
  const isDark = theme === 'dark';

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      position: 'relative',
      overflow: 'hidden',
      backgroundColor: isDark ? '#0a0a0f' : '#f5f5f5',
      transition: 'background-color 0.3s ease',
      color: isDark ? '#fff' : '#1C2536'
    }}>
      <PipelineUI />
      <PipelineToolbar />
    </div>
  );
}

export default App;

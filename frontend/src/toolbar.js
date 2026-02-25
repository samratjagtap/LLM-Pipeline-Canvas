// toolbar.js

import { Dock } from './components/Dock';
import { useStore } from './store';
import { DarkModeToggle } from '@anatoliygatt/dark-mode-toggle';
import { SubmitButton } from './submit';

export const PipelineToolbar = () => {
    const theme = useStore((state) => state.theme);
    const setTheme = useStore((state) => state.setTheme);

    const onDragStart = (event, nodeType) => {
        const appData = { nodeType };
        event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
        event.dataTransfer.effectAllowed = 'move';
    };

    const dockItems = [
        { type: 'customInput', label: 'Input', icon: '/nodeIcons/inputNode.png' },
        { type: 'llm', label: 'LLM', icon: '/nodeIcons/LLMNode.png' },
        { type: 'customOutput', label: 'Output', icon: '/nodeIcons/outputNode.png' },
        { type: 'text', label: 'Text', icon: '/nodeIcons/textNode.png' },
        { type: 'number', label: 'Number', icon: '/nodeIcons/numberNode.png' },
        { type: 'condition', label: 'Condition', icon: '/nodeIcons/conditionNode.png' },
        { type: 'transform', label: 'Transform', icon: '/nodeIcons/transformNode.png' },
        { type: 'merge', label: 'Merge', icon: '/nodeIcons/mergeNode.png' },
        { type: 'filter', label: 'Filter', icon: '/nodeIcons/filterNode.png' },
    ].map(item => ({
        ...item,
        onDragStart: (e, type) => onDragStart(e, type),
    }));

    return (
        <>
            {/* Top Section: Dock, Theme Toggle, and Submit Button */}
            <div style={{ 
                position: 'absolute',
                top: '20px',
                left: '50%',
                transform: 'translateX(-50%)',
                padding: '0',
                display: 'flex',
                alignItems: 'center',
                gap: '20px',
                zIndex: 10,
                pointerEvents: 'none',
                flexDirection: 'row',
            }}>
                {/* Dock */}
                <div style={{ pointerEvents: 'auto' }}>
                    <Dock items={dockItems} />
                </div>
                {/* Toggle and Submit Button stacked vertically */}
                <div style={{
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '10px',
                    pointerEvents: 'auto',
                }}>
                    <div style={{ pointerEvents: 'auto' }}>
                        <DarkModeToggle
                            mode={theme}
                            dark="Dark"
                            light="Light"
                            size="sm"
                            onChange={(mode) => {
                                setTheme(mode);
                            }}
                            inactiveTrackColor="rgba(132, 0, 255, 0.2)"
                            inactiveTrackColorOnHover="rgba(132, 0, 255, 0.3)"
                            inactiveTrackColorOnActive="rgba(132, 0, 255, 0.25)"
                            activeTrackColor="rgba(132, 0, 255, 0.6)"
                            activeTrackColorOnHover="rgba(132, 0, 255, 0.7)"
                            activeTrackColorOnActive="rgba(132, 0, 255, 0.65)"
                            inactiveThumbColor="rgba(132, 0, 255, 0.8)"
                            activeThumbColor="rgba(132, 0, 255, 1)"
                            inactiveLabelColor="rgba(132, 0, 255, 1)"
                            activeLabelColor="rgba(132, 0, 255, 1)"
                            focusRingColor="rgba(132, 0, 255, 0.5)"
                            ariaLabel="Toggle color scheme"
                        />
                    </div>
                    <div style={{ pointerEvents: 'auto' }}>
                        <SubmitButton />
                    </div>
                </div>
            </div>
        </>
    );
};

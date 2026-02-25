// submit.js

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { useStore } from './store';
import { shallow } from 'zustand/shallow';

const selector = (state) => ({
    nodes: state.nodes,
    edges: state.edges,
});

const ResultModal = ({ isOpen, onClose, data, error, theme = 'dark' }) => {
    const [mounted, setMounted] = useState(false);
    const isDark = theme === 'dark';

    useEffect(() => {
        setMounted(true);
        return () => setMounted(false);
    }, []);

    if (!isOpen || !mounted) return null;

    const backdropStyle = {
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        width: '100vw',
        height: '100vh',
        backgroundColor: isDark ? 'rgba(0, 0, 0, 0.7)' : 'rgba(0, 0, 0, 0.5)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 10000,
        margin: 0,
        padding: '20px',
        boxSizing: 'border-box',
    };

    const modalStyle = {
        backgroundColor: isDark ? 'rgba(26, 26, 46, 0.95)' : 'rgba(255, 255, 255, 0.95)',
        borderRadius: '16px',
        padding: '32px',
        maxWidth: '500px',
        width: '100%',
        maxHeight: '90vh',
        overflowY: 'auto',
        boxShadow: isDark 
            ? '0 20px 60px rgba(0, 0, 0, 0.5)' 
            : '0 20px 60px rgba(0, 0, 0, 0.3)',
        border: isDark ? '1px solid rgba(132, 0, 255, 0.3)' : '1px solid rgba(132, 0, 255, 0.2)',
        backdropFilter: 'blur(10px)',
        WebkitBackdropFilter: 'blur(10px)',
        position: 'relative',
        margin: 0,
        boxSizing: 'border-box',
    };

    const headerStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        marginBottom: '24px',
        paddingBottom: '16px',
        borderBottom: isDark ? '2px solid rgba(132, 0, 255, 0.3)' : '2px solid rgba(240, 240, 240, 1)',
    };

    const titleStyle = {
        fontSize: '24px',
        fontWeight: 'bold',
        color: isDark ? '#ffffff' : '#1C2536',
        margin: 0,
    };

    const closeButtonStyle = {
        background: 'none',
        border: 'none',
        fontSize: '28px',
        cursor: 'pointer',
        color: isDark ? 'rgba(255, 255, 255, 0.7)' : '#666',
        padding: '0',
        width: '32px',
        height: '32px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '50%',
        transition: 'all 0.2s',
    };

    const contentStyle = {
        marginBottom: '24px',
    };

    const resultItemStyle = {
        display: 'flex',
        justifyContent: 'space-between',
        alignItems: 'center',
        padding: '16px',
        marginBottom: '12px',
        backgroundColor: isDark ? 'rgba(60, 60, 70, 0.6)' : '#f8f9fa',
        borderRadius: '8px',
        transition: 'background-color 0.2s',
    };

    const labelStyle = {
        fontSize: '16px',
        color: isDark ? 'rgba(255, 255, 255, 0.7)' : '#666',
        fontWeight: '500',
    };

    const valueStyle = {
        fontSize: '18px',
        fontWeight: 'bold',
        color: isDark ? '#ffffff' : '#1C2536',
    };

    const badgeStyle = (isDag) => ({
        padding: '6px 16px',
        borderRadius: '20px',
        fontSize: '14px',
        fontWeight: '600',
        backgroundColor: isDag 
            ? (isDark ? 'rgba(76, 175, 80, 0.3)' : '#d4edda')
            : (isDark ? 'rgba(244, 67, 54, 0.3)' : '#f8d7da'),
        color: isDag 
            ? (isDark ? '#81c784' : '#155724')
            : (isDark ? '#ef5350' : '#721c24'),
    });

    const buttonStyle = {
        width: '100%',
        padding: '12px 24px',
        fontSize: '16px',
        fontWeight: '600',
        color: '#ffffff',
        backgroundColor: 'rgba(132, 0, 255, 0.8)',
        border: '1px solid rgba(132, 0, 255, 0.5)',
        borderRadius: '8px',
        cursor: 'pointer',
        transition: 'all 0.2s',
    };

    const modalContent = (
        <div 
            style={backdropStyle} 
            onClick={onClose}
        >
            <div 
                style={modalStyle} 
                onClick={(e) => e.stopPropagation()}
            >
                <div style={headerStyle}>
                    <h2 style={titleStyle}>
                        {error ? 'Error' : 'Pipeline Analysis Results'}
                    </h2>
                    <button
                        style={closeButtonStyle}
                        onClick={onClose}
                        onMouseEnter={(e) => {
                            e.target.style.backgroundColor = isDark ? 'rgba(132, 0, 255, 0.2)' : '#f0f0f0';
                            e.target.style.color = isDark ? '#ffffff' : '#000';
                        }}
                        onMouseLeave={(e) => {
                            e.target.style.backgroundColor = 'transparent';
                            e.target.style.color = isDark ? 'rgba(255, 255, 255, 0.7)' : '#666';
                        }}
                    >
                        ×
                    </button>
                </div>
                
                <div style={contentStyle}>
                    {error ? (
                        <div style={{ 
                            color: isDark ? '#ef5350' : '#dc3545', 
                            padding: '16px', 
                            backgroundColor: isDark ? 'rgba(244, 67, 54, 0.2)' : '#f8d7da', 
                            borderRadius: '8px',
                            border: isDark ? '1px solid rgba(244, 67, 54, 0.3)' : 'none'
                        }}>
                            <strong>Error:</strong> {error}
                            <div style={{ marginTop: '12px', fontSize: '14px', opacity: 0.9 }}>
                                Please check:
                                <ul style={{ marginTop: '8px', paddingLeft: '20px' }}>
                                    <li>Is the backend server running on http://localhost:8000?</li>
                                    <li>Check the browser console for more details.</li>
                                </ul>
                            </div>
                        </div>
                    ) : data ? (
                        <>
                            <div style={resultItemStyle}>
                                <span style={labelStyle}>Number of Nodes</span>
                                <span style={valueStyle}>{data.num_nodes}</span>
                            </div>
                            <div style={resultItemStyle}>
                                <span style={labelStyle}>Number of Edges</span>
                                <span style={valueStyle}>{data.num_edges}</span>
                            </div>
                            <div style={resultItemStyle}>
                                <span style={labelStyle}>Is DAG</span>
                                <span style={badgeStyle(data.is_dag)}>
                                    {data.is_dag ? 'Yes' : 'No'}
                                </span>
                            </div>
                        </>
                    ) : null}
                </div>

                <button
                    style={buttonStyle}
                    onClick={onClose}
                    onMouseEnter={(e) => {
                        e.target.style.backgroundColor = 'rgba(132, 0, 255, 1)';
                        e.target.style.borderColor = 'rgba(132, 0, 255, 0.7)';
                        e.target.style.transform = 'translateY(-1px)';
                    }}
                    onMouseLeave={(e) => {
                        e.target.style.backgroundColor = 'rgba(132, 0, 255, 0.8)';
                        e.target.style.borderColor = 'rgba(132, 0, 255, 0.5)';
                        e.target.style.transform = 'translateY(0)';
                    }}
                >
                    Close
                </button>
            </div>
        </div>
    );

    return createPortal(modalContent, document.body);
};

export const SubmitButton = () => {
    const { nodes, edges } = useStore(selector, shallow);
    const theme = useStore((state) => state.theme);
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [resultData, setResultData] = useState(null);
    const [error, setError] = useState(null);
    const isDark = theme === 'dark';

    const handleSubmit = async (e) => {
        e.preventDefault();
        e.stopPropagation();
        console.log('Submit button clicked');
        console.log('Nodes:', nodes);
        console.log('Edges:', edges);
        
        try {
            // Ensure nodes and edges are arrays
            const nodesArray = Array.isArray(nodes) ? nodes : [];
            const edgesArray = Array.isArray(edges) ? edges : [];
            
            const requestBody = {
                nodes: nodesArray,
                edges: edgesArray,
            };
            
            console.log('Sending request to:', 'http://localhost:8000/pipelines/parse');
            console.log('Request body:', JSON.stringify(requestBody, null, 2));
            
            const response = await fetch('http://localhost:8000/pipelines/parse', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                },
                body: JSON.stringify(requestBody),
            });

            console.log('Response status:', response.status);
            console.log('Response ok:', response.ok);

            if (!response.ok) {
                const errorText = await response.text();
                console.error('Response error:', errorText);
                throw new Error(`Network response was not ok: ${response.status} - ${errorText}`);
            }

            const data = await response.json();
            console.log('Response data:', data);
            
            setResultData(data);
            setError(null);
            setIsModalOpen(true);
        } catch (err) {
            console.error('Error submitting pipeline:', err);
            setError(err.message);
            setResultData(null);
            setIsModalOpen(true);
        }
    };

    const handleCloseModal = () => {
        setIsModalOpen(false);
        setResultData(null);
        setError(null);
    };

    return (
        <>
            <button 
                type="button" 
                onClick={handleSubmit}
                style={{
                    padding: '16px 40px',
                    fontSize: '18px',
                    fontWeight: '600',
                    color: 'rgba(132, 0, 255, 1)',
                    backgroundColor: isDark ? 'rgba(26, 26, 46, 0.3)' : 'rgba(255, 255, 255, 0.3)',
                    border: isDark ? '1px solid rgba(132, 0, 255, 0.3)' : '1px solid rgba(132, 0, 255, 0.2)',
                    borderRadius: '12px',
                    cursor: 'pointer',
                    transition: 'all 0.2s ease',
                    width: 'fit-content',
                    minWidth: '150px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    gap: '10px',
                    backdropFilter: 'blur(10px)',
                    WebkitBackdropFilter: 'blur(10px)',
                    boxShadow: isDark 
                        ? '0 4px 15px rgba(0, 0, 0, 0.2)' 
                        : '0 4px 15px rgba(0, 0, 0, 0.1)',
                }}
                onMouseEnter={(e) => {
                    e.target.style.backgroundColor = isDark 
                        ? 'rgba(132, 0, 255, 0.2)' 
                        : 'rgba(132, 0, 255, 0.15)';
                    e.target.style.borderColor = isDark 
                        ? 'rgba(132, 0, 255, 0.5)' 
                        : 'rgba(132, 0, 255, 0.4)';
                    e.target.style.color = 'rgba(132, 0, 255, 1)';
                    e.target.style.backdropFilter = 'blur(10px)';
                    e.target.style.WebkitBackdropFilter = 'blur(10px)';
                }}
                onMouseLeave={(e) => {
                    e.target.style.backgroundColor = isDark 
                        ? 'rgba(26, 26, 46, 0.3)' 
                        : 'rgba(255, 255, 255, 0.3)';
                    e.target.style.borderColor = isDark 
                        ? 'rgba(132, 0, 255, 0.3)' 
                        : 'rgba(132, 0, 255, 0.2)';
                    e.target.style.color = 'rgba(132, 0, 255, 1)';
                    e.target.style.backdropFilter = 'blur(10px)';
                    e.target.style.WebkitBackdropFilter = 'blur(10px)';
                }}
            >
                <img 
                    src="/submitButton.png" 
                    alt="Submit" 
                    style={{
                        width: '20px',
                        height: '20px',
                        objectFit: 'contain',
                        filter: 'brightness(0) saturate(100%) invert(27%) sepia(51%) saturate(2878%) hue-rotate(247deg) brightness(104%) contrast(97%)'
                    }}
                />
                Submit
            </button>
            <ResultModal 
                isOpen={isModalOpen} 
                onClose={handleCloseModal} 
                data={resultData}
                error={error}
                theme={theme}
            />
        </>
    );
}

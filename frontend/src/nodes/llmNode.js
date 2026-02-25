

import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const llmConfig = {
  title: "LLM",
  handles: [
    { 
      type: "target", 
      position: Position.Left, 
      id: "system",
      style: { top: `${100/3}%` }
    },
    { 
      type: "target", 
      position: Position.Left, 
      id: "prompt",
      style: { top: `${200/3}%` }
    },
    { 
      type: "source", 
      position: Position.Right, 
      id: "response" 
    }
  ],
  content: "This is a LLM."
};

export const LLMNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={llmConfig} />
);
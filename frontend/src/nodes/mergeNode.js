
import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const mergeConfig = {
  title: "Merge",
  handles: [
    { type: "target", position: Position.Left, id: "input1", style: { top: '25%' } },
    { type: "target", position: Position.Left, id: "input2", style: { top: '50%' } },
    { type: "target", position: Position.Left, id: "input3", style: { top: '75%' } },
    { type: "source", position: Position.Right, id: "output" }
  ],
  fields: [
    { 
      type: "select", 
      label: "Merge Type", 
      key: "mergeType", 
      options: ["Concatenate", "Join", "Combine"],
      defaultValue: "Concatenate"
    },
    { 
      type: "text", 
      label: "Separator", 
      key: "separator", 
      defaultValue: null
    }
  ]
};

export const MergeNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={mergeConfig} />
);

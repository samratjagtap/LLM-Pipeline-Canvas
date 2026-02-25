
import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const conditionConfig = {
  title: "Condition",
  handles: [
    { type: "target", position: Position.Left, id: "input" },
    { type: "source", position: Position.Right, id: "true", style: { top: '30%' } },
    { type: "source", position: Position.Right, id: "false", style: { top: '70%' } }
  ],
  fields: [
    { 
      type: "text", 
      label: "Condition", 
      key: "condition", 
      defaultValue: null
    }
  ]
};

export const ConditionNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={conditionConfig} />
);



import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const inputConfig = {
  title: "Input",
  handles: [
    { type: "source", position: Position.Right, id: "value" }
  ],
  fields: [
    { 
      type: "text", 
      label: "Name", 
      key: "inputName", 
      defaultValue: (id) => id.replace('customInput-', 'input_')
    },
    { 
      type: "select", 
      label: "Type", 
      key: "inputType", 
      options: ["Text", "File"],
      defaultValue: "Text"
    }
  ]
};

export const InputNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={inputConfig} />
);
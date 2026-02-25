

import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const transformConfig = {
  title: "Transform",
  handles: [
    { type: "target", position: Position.Left, id: "input" },
    { type: "source", position: Position.Right, id: "output" }
  ],
  fields: [
    { 
      type: "select", 
      label: "Operation", 
      key: "operation", 
      options: ["Uppercase", "Lowercase", "Reverse", "Trim"],
      defaultValue: "Uppercase"
    },
    { 
      type: "textarea", 
      label: "Custom Function", 
      key: "customFunction", 
      defaultValue: ""
    }
  ],
  styles: {
    height: 120
  }
};

export const TransformNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={transformConfig} />
);

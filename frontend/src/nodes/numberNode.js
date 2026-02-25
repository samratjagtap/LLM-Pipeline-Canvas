

import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const numberConfig = {
  title: "Number",
  handles: [
    { type: "target", position: Position.Left, id: "input" },
    { type: "source", position: Position.Right, id: "output" }
  ],
  fields: [
    { 
      type: "number", 
      label: "Value", 
      key: "numberValue", 
      defaultValue: null
    }
  ]
};

export const NumberNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={numberConfig} />
);


import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const outputConfig = {
  title: "Output",
  handles: [
    { type: "target", position: Position.Left, id: "value" }
  ],
  fields: [
    { 
      type: "text", 
      label: "Name", 
      key: "outputName", 
      defaultValue: (id) => id.replace('customOutput-', 'output_')
    },
    { 
      type: "select", 
      label: "Type", 
      key: "outputType", 
      options: ["Text", "File"],
      defaultValue: "Text"
    }
  ]
};

export const OutputNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={outputConfig} />
);
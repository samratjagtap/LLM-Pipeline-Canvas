

import { BaseNode } from './baseNode';
import { Position } from 'reactflow';

const filterConfig = {
  title: "Filter",
  handles: [
    { type: "target", position: Position.Left, id: "input" },
    { type: "source", position: Position.Right, id: "output" }
  ],
  fields: [
    { 
      type: "select", 
      label: "Filter Type", 
      key: "filterType", 
      options: ["Contains", "Starts With", "Ends With", "Regex"],
      defaultValue: "Contains"
    },
    { 
      type: "text", 
      label: "Pattern", 
      key: "pattern", 
      defaultValue: ""
    }
  ]
};

export const FilterNode = ({ id, data }) => (
  <BaseNode id={id} data={data} config={filterConfig} />
);

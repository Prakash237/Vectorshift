import { Handle, Position } from "reactflow";

export default function BaseNode({ title, inputs = [], outputs = [], children }) {
  return (
    <div className="node-card">
      {/* Inputs */}
      {inputs.map((h, i) => (
        <Handle
          key={h.id}
          type="target"
          position={Position.Left}
          id={h.id}
          style={{ top: `${(i + 1) * 25}%` }}
        />
      ))}

      <div className="node-header">{title}</div>
      <div className="node-body">{children}</div>

      {/* Outputs */}
      {outputs.map((h, i) => (
        <Handle
          key={h.id}
          type="source"
          position={Position.Right}
          id={h.id}
          style={{ top: `${(i + 1) * 50}%` }}
        />
      ))}
    </div>
  );
}

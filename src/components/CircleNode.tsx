"use client";

import { Handle, Position, type Node, type NodeProps } from "@xyflow/react";

type CircleNodeData = {
  label: string;
  isAccept?: boolean;
};

type CircleNodeType = Node<CircleNodeData, "circle">;

export default function CircleNode({ data }: NodeProps<CircleNodeType>) {
  return (
    <div className="relative flex h-24 w-24 items-center justify-center rounded-full border-4 border-black bg-white text-2xl font-semibold">
      {/* LEFT */}
      <Handle id="left-source" type="source" position={Position.Left} style={{ left: -8, top: "42%" }} />
      <Handle id="left-target" type="target" position={Position.Left} style={{ left: -8, top: "58%" }} />

      {/* RIGHT */}
      <Handle id="right-source" type="source" position={Position.Right} style={{ right: -8, top: "42%" }} />
      <Handle id="right-target" type="target" position={Position.Right} style={{ right: -8, top: "58%" }} />

      {/* TOP */}
      <Handle id="top-source" type="source" position={Position.Top} style={{ top: -8, left: "58%" }} />
      <Handle id="top-target" type="target" position={Position.Top} style={{ top: -8, left: "42%" }} />

      {/* BOTTOM */}
      <Handle id="bottom-source" type="source" position={Position.Bottom} style={{ bottom: -8, left: "58%" }} />
      <Handle id="bottom-target" type="target" position={Position.Bottom} style={{ bottom: -8, left: "42%" }} />

      <span>{data.label}</span>
    </div>
  );
}
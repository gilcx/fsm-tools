"use client";

import {
  Background,
  Controls,
  MiniMap,
  ReactFlow,
  useEdgesState,
  useNodesState,
  type Edge,
  type Node,
} from "@xyflow/react";
import "@xyflow/react/dist/style.css";

import CircleNode from "./CircleNode";
import SelfLoopEdge from "./SelfLoopEdge";

const nodeTypes = {
  circle: CircleNode,
};

const edgeTypes = {
  selfloop: SelfLoopEdge,
};

const defaultNodeType = "circle";

const defaultEdgeStyle = {
  stroke: "black",
  strokeWidth: 2,
};

const defaultMarkerEnd = {
  type: "arrowclosed" as const,
  color: "black",
  width: 20,
  height: 20,
};

function makeNode(id: string, x: number, y: number, label?: string): Node {
  return {
    id,
    position: { x, y },
    data: { label: label ?? id },
    type: defaultNodeType,
  };
}

function makeEdge(
  id: string,
  source: string,
  target: string,
  label: string,
  sourceHandle = "right-source",
  targetHandle = "left-target"
): Edge {
  return {
    id,
    source,
    target,
    sourceHandle,
    targetHandle,
    label,
    type: "default",
    style: defaultEdgeStyle,
    markerEnd: defaultMarkerEnd,
  };
}

const initialNodes: Node[] = [
  makeNode("q0", 220, 120),
  makeNode("q1", 420, 40),
  makeNode("q2", 650, 220),
];

const initialEdges: Edge[] = [
  makeEdge("q0-q1", "q0", "q1", "a"),
  makeEdge("q0-q2", "q0", "q2", "b"),
  makeEdge("q1-q2", "q1", "q2", "b"),
  {
    ...makeEdge("q1-q1", "q1", "q1", "a", "top-source", "top-target"),
    type: "selfloop",
    style: { ...defaultEdgeStyle, strokeWidth: 6 },
  },
];

export default function AutomatonCanvas() {
  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  return (
    <div className="h-full w-full bg-white">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        nodeTypes={nodeTypes}
        edgeTypes={edgeTypes}
        fitView
      >
        <Background />
        <Controls />
        <MiniMap />
      </ReactFlow>
    </div>
  );
}
"use client";

import {
  BaseEdge,
  EdgeLabelRenderer,
  getStraightPath,
  type EdgeProps,
} from "@xyflow/react";

export default function SelfLoopEdge({
  id,
  sourceX,
  sourceY,
  targetX,
  targetY,
  label,
  markerEnd,
}: EdgeProps) {
  const loopHeight = 90;
  const loopWidth = 70;

  const path = `
    M ${sourceX} ${sourceY}
    C ${sourceX + loopWidth} ${sourceY - loopHeight},
      ${targetX - loopWidth} ${targetY - loopHeight},
      ${targetX} ${targetY}
  `;

  const labelX = sourceX;
  const labelY = sourceY - loopHeight +4;

  return (
    <>
      <BaseEdge
        id={id}
        path={path}
        style={{ stroke: "black", strokeWidth: 2 }}
        markerEnd={markerEnd}
      />
      <EdgeLabelRenderer>
        <div
          style={{
            position: "absolute",
            transform: `translate(-50%, -50%) translate(${labelX}px, ${labelY}px)`,
            pointerEvents: "all",
            fontSize:16,
            fontWeight: 67,
            background: "white",
            padding: "0 4px",
          }}
        >
          {label}
        </div>
      </EdgeLabelRenderer>
    </>
  );
}
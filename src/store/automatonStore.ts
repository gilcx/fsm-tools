import { create } from "zustand";
import type { Node, Edge } from "@xyflow/react";

type AutomatonState = {
  nodes: Node[];
  edges: Edge[];
  addNode: () => void;
};

let nodeCount = 3;

export const useAutomatonStore = create<AutomatonState>((set) => ({
  nodes: [
    {
      id: "q0",
      position: { x: 220, y: 120 },
      data: { label: "q0" },
      type: "circle",
    },
    {
      id: "q1",
      position: { x: 420, y: 40 },
      data: { label: "q1" },
      type: "circle",
    },
    {
      id: "q2",
      position: { x: 650, y: 220 },
      data: { label: "q2" },
      type: "circle",
    },
  ],
  edges: [],

  addNode: () =>
    set((state) => {
      const id = `q${nodeCount++}`;
      return {
        nodes: [
          ...state.nodes,
          {
            id,
            position: {
              x: 200 + Math.random() * 300,
              y: 100 + Math.random() * 300,
            },
            data: { label: id },
            type: "circle",
          },
        ],
      };
    }),
}));
"use client";

export default function Sidebar() {
  return (
    <aside className="h-full w-full bg-white flex flex-col">
      {/* Top tools section */}
      <div className="border-b-4 border-yellow-500 p-4 space-y-6">
        <div className="space-y-4">
          <button className="w-full rounded border-2 border-black p-3 text-left font-semibold hover:bg-gray-100" onClick={() => console.log("Add State")}>
            Add State
          </button>

          <button className="w-full rounded border-2 border-black p-3 text-left font-semibold hover:bg-gray-100" onClick={() => console.log("Add Final State")}>
            Add Final State
          </button>

          <button className="w-full rounded border-2 border-black p-3 text-left font-semibold hover:bg-gray-100" onClick={() => console.log("Add Connector")}>
            Add Connector
          </button>
        </div>
      </div>

      {/* Regex section */}
      <div className="border-b-4 border-yellow-500 p-4">
        <label className="mb-3 block text-2xl font-bold">REGEX:</label>

        <div className="flex gap-2">
          <input
            type="text"
            placeholder="e.g. a*b"
            className="flex-1 border-2 border-black px-3 py-2 outline-none"
          />
          <button className="border-2 border-black px-4 py-2 font-bold hover:bg-gray-100">
            Generate!
          </button>
        </div>
      </div>

      {/* Raw input section */}
      <div className="flex-1 border-b-4 border-yellow-500 p-4">
        <label className="mb-3 block text-2xl font-bold">
          Raw Data
        </label>

        <textarea
          placeholder={`states: q0,q1,q2
start: q0
final: q2
q0 ->[a] q1
q0 ->[b] q2`}
          className="h-full min-h-[220px] w-full resize-none border-2 border-black p-3 outline-none"
        />
      </div>

      {/* Bottom button */}
      <div className="p-4">
        <button className="w-full border-2 border-black px-4 py-3 text-xl font-bold hover:bg-gray-100">
          Compile & Render
        </button>
      </div>
    </aside>
  );
}
import AutomatonCanvas from "@/components/AutomatonCanvas";
import Sidebar from "@/components/Sidebar";

export default function VisualizerPage() {
  return (
    <main className="h-screen w-screen flex">
      <div className="w-[420px] border-r-4 border-yellow-500">
        <Sidebar />
      </div>
      <div className="flex-1 flex flex-col">
        <div className="flex-1 border-b-4 border-red-500">
        </div>
        <AutomatonCanvas></AutomatonCanvas>
        <div className="h-[320px]">
        </div>
      </div>
    </main>
  );
}
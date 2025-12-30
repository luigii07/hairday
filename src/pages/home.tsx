import Schedule from "../core-components/schedule";
import Sidebar from "../core-components/sidebar";

export default function Home() {
  return (
    <main className="relative min-h-screen p-3 flex gap-3 flex-col lg:flex-row max-w-360 mx-auto">
      <Sidebar />
      <Schedule />
    </main>
  )
}
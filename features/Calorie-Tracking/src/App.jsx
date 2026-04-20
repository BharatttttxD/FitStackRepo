import { useEffect } from "react";
import { DiaryProvider, useDiary } from "./context/DiaryContext";
import Navbar    from "./components/Navbar";
import DiaryForm from "./components/DiaryForm";
import DiaryList from "./components/DiaryList";
import "./styles/global.css";
import "./styles/Layout.css";

function AppInner() {
  const { fetchAll } = useDiary();
  useEffect(() => { fetchAll(); }, [fetchAll]);

  return (
    <div className="app-layout">
      <Navbar />
      <div className="app-body">
        {/* Left – Add / Edit form */}
        <aside className="panel-left">
          <DiaryForm />
        </aside>

        {/* Right – Day-wise diary with meal columns */}
        <main className="panel-right">
          <DiaryList />
        </main>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <DiaryProvider>
      <AppInner />
    </DiaryProvider>
  );
}

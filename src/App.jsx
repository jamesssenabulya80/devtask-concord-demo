import { useState } from "react";

import Sidebar from "./components/Sidebar";

function App() {
  // Track the currently selected page
  const [activePage, setActivePage] = useState("Dashboard");

  return (
    <div className="app-layout">
      <Sidebar activePage={activePage} setActivePage={setActivePage} />

      <main className="main-content">
        <h1>{activePage}</h1>

        <p>Welcome to your DevTask workspace.</p>
      </main>
    </div>
  );
}

export default App;

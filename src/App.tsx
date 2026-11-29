import { useState } from "react";
import ChatModal from "./components/ChatModal";
import CursorLabel from "./components/CursorLabel";
import Home from "./pages/Home";

/** The halo hero is the entrance now — no loader overlay, no phase
 *  machinery. Home renders the header + hero + sections. */
export default function App() {
  const [chatOpen, setChatOpen] = useState(false);

  return (
    <>
      <CursorLabel />
      <Home onOpenChat={() => setChatOpen(true)} />
      {chatOpen && <ChatModal onClose={() => setChatOpen(false)} />}
    </>
  );
}

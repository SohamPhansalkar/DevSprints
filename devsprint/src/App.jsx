import { Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";



if (!localStorage.getItem("devsprintsFlow")) {
  localStorage.setItem(
    "devsprintsFlow",
    JSON.stringify({
      registration: true,
      submission: true
    })
  );
}

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
    </Routes>
  );
}
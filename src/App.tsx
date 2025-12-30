import { Route, Routes } from "react-router-dom";
import PageComponents from "./pages/page-components";
import Home from "./pages/home";
import { Toaster } from "react-hot-toast";

export default function App() {
  return (
    <>
      <Toaster />
      <Routes>
        <Route index element={<Home />} />
        <Route path="/components" element={<PageComponents />} />
      </Routes>
    </>
  )
}
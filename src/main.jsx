import React from "react";
import ReactDOM from "react-dom/client";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import CatalogPage, { catalogLoader } from "./pages/CatalogPage.jsx";
import "./styles.css";

const router = createBrowserRouter([
  {
    path: "/",
    loader: catalogLoader,
    element: <CatalogPage />,
    HydrateFallback: CatalogLoading,
  },
]);

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <RouterProvider router={router} />
  </React.StrictMode>,
);

function CatalogLoading() {
  return (
    <main className="grid min-h-screen place-items-center bg-[#f8f8f6] text-[#777872]">
      <p className="text-sm">Menyiapkan katalog pilihan...</p>
    </main>
  );
}

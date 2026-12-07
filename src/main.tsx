import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import { createBrowserRouter } from "react-router";
import { Recipes } from "./pages/recipes";
import { About } from "./pages/about";
import { NotFound } from "./pages/notFound";
import { RouterProvider } from "react-router/dom";
import { Layout } from "./components/layout";
import { RecipeDetail } from "./pages/recipeDetail";

const router = createBrowserRouter([
  {
    path: "/",
    Component: Layout,
    children: [
      { index: true, Component: Recipes },
      { path: "uppskrift/:id", Component: RecipeDetail },
      { path: "um-okkur", Component: About },
      { path: "*", Component: NotFound },
    ],
  },
]);

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <RouterProvider router={router} />
  </StrictMode>,
);

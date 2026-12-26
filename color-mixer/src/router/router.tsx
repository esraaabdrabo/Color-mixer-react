import { createBrowserRouter, Navigate } from "react-router";
import { ColorsMixingScreen } from "../features/mixing/screens/ColorsMixingScreen.tsx";
import { routes } from "./routes.ts";

export const router = createBrowserRouter([
  { path: routes.mixing, element: <ColorsMixingScreen /> },
  { path: "*", element: <Navigate to={routes.mixing} replace /> },
]);

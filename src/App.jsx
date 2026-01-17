import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { allRoutes } from "./routes/router";

const router = createBrowserRouter(allRoutes);

function App() {

  return (
    <>
    <RouterProvider router={router} />
    </>
  )
}

export default App

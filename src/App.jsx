import { RouterProvider } from "react-router-dom";
import AppRouter from "./routing/AppRouter";

function App() {
  return <RouterProvider router={AppRouter} />;
}

export default App;
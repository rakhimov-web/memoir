import { RouterProvider } from "react-router-dom";
import { router } from "./router/routes";
import "./App.css";

const App = () => {
  return <RouterProvider router={router} />;
};

export default App;

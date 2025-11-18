import { createBrowserRouter } from "react-router";
import MainLayout from "../layout/MainLayout";
import AllModels from "../pages/AllModels/AllModels";
import Login from "../Pages/Auth/Login";
import PrivateRoute from "./PrivateRoute";
import Profile from "../pages/Profile/Profile";
import Registration from "../pages/Auth/Registrantion";
import AddModal from "../pages/AddModal/AddModal";
import ModelDetails from "../pages/ModelDetails/ModelDetails";
import UpdateModel from "../pages/UpdateModel/UpdateModel";
import Home from "../pages/Home/Home";
import MyModels from "../pages/MyModels/MyModels";
import MyDownloads from "../pages/MyDownloads/MyDownloads";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <MainLayout />,
    children: [
      {
        path: "/",
        element: <Home />,
        loader: () =>
          fetch(`https://3d-models-server-rosy.vercel.app/latest-models`),
      },
      {
        path: "/all-models",
        element: <AllModels />,
        loader: () => fetch(`https://3d-models-server-rosy.vercel.app/models`),
      },
      {
        path: "/profile",
        element: (
          <PrivateRoute>
            <Profile />
          </PrivateRoute>
        ),
      },
      {
        path: "/add-model",
        element: (
          <PrivateRoute>
            <AddModal />
          </PrivateRoute>
        ),
      },
      {
        path: "/model-details/:id",
        element: (
          <PrivateRoute>
            <ModelDetails />
          </PrivateRoute>
        ),

        // loader: ({ params }) =>
        //   fetch(`https://3d-models-server-rosy.vercel.app/models/${params.id}`, {
        //     headers: { authorization: "Hello..." },
        //   }),
      },
      {
        path: "/my-models",
        element: (
          <PrivateRoute>
            <MyModels />
          </PrivateRoute>
        ),
      },
      {
        path: "/downloads",
        element: (
          <PrivateRoute>
            <MyDownloads />
          </PrivateRoute>
        ),
      },
      {
        path: "/update-model/:id",
        element: (
          <PrivateRoute>
            <UpdateModel />
          </PrivateRoute>
        ),
        loader: ({ params }) =>
          fetch(`https://3d-models-server-rosy.vercel.app/models/${params.id}`),
      },
      {
        path: "/auth/login",
        element: <Login />,
      },
      {
        path: "/auth/register",
        element: <Registration />,
      },
    ],
  },
]);

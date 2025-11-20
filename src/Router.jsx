import { createBrowserRouter } from "react-router";
import NotFound from "./components/NotFound";
import Layout from "./Layout";
import LandingPage from "./pages/LandingPage";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Courses from "./pages/Courses";
import Placement from "./pages/Placement";
import CorporateTraining from "./pages/CorporateTraining";
import OnlineRegistration from "./pages/OnlineRegistration";
import Certificate from "./pages/Certificate";
import CareerGuidance from "./pages/CareerGuidance";
import Others from "./pages/Others";
import LearnUseEffect from "./components/LearnUseEffect";
import CourseDetails from "./pages/CourseDetails";

const router = createBrowserRouter([
  {
    path: "/",
    element: <Layout />,
    children: [
      {
        path: "",
        index: true,
        element: <LandingPage />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "register",
        element: <Register />,
      },
      {
        path: "courses",
        element: <Courses />,
      },
      {
        path: "course/:courseId?",
        element: <CourseDetails />,
      },
      {
        path: "placement",
        element: <Placement />,
      },
      {
        path: "corporate-training",
        element: <CorporateTraining />,
      },
      {
        path: "online-registration",
        element: <OnlineRegistration />,
      },
      {
        path: "certificate",
        element: <Certificate />,
      },
      {
        path: "career-guidance",
        element: <CareerGuidance />,
      },
      {
        path: "others",
        element: <Others />,
      },
      {
        path: "learn",
        element: <LearnUseEffect />,
      },
      {
        path: "*",
        element: <NotFound />,
      },
    ],
  },
  {},
]);

export default router;

import { lazy, Suspense } from "react";
import { Routes, Route } from "react-router";
import AppLayout from "../layouts/AppLayout";
import AuthLayout from "../layouts/AuthLayout";
import ProtectedAdminRoute from "./ProtectedAdminRoute";

import Home from "../pages/Home";
import Courses from "../pages/Courses";
import Quiz from "../pages/Quiz";
import TakeTest from "../pages/TakeTest";
import QuizResult from "../pages/QuizResult";
import About from "../pages/About";
import Enquire from "../pages/Enquire";
import Login from "../pages/Login";
import Signup from "../pages/Signup";
import CoursePayment from "../pages/CoursePayment";

import OfflineScreen from "../components/OfflineScreen";
import useOnlineStatus from "../hooks/useOnlineStatus";

// Visitors never open the admin area, so it loads only when needed.
const AdminLayout = lazy(() => import("../admin/layout/AdminLayout"));
const Dashboard = lazy(() => import("../admin/pages/AdminDashboard"));
const Users = lazy(() => import("../admin/pages/Users"));
const Teams = lazy(() => import("../admin/pages/Teams"));
const Students = lazy(() => import("../admin/pages/AdminStudents"));
const AdminCourses = lazy(() => import("../admin/pages/AdminCourses"));
const AdminCourseForm = lazy(() => import("../admin/pages/AdminCourseForm"));
const Quizzes = lazy(() => import("../admin/pages/Quizzes"));
const QuizForm = lazy(() => import("../admin/pages/QuizForm"));
const Coupons = lazy(() => import("../admin/pages/Coupons"));
const CouponForm = lazy(() => import("../admin/pages/CouponForm"));
const Questions = lazy(() => import("../admin/pages/Questions"));
const Enquiries = lazy(() => import("../admin/pages/Enquiries"));
const Schools = lazy(() => import("../admin/pages/Schools"));
const SchoolForm = lazy(() => import("../admin/pages/SchoolForm"));
const SchoolDetails = lazy(() => import("../admin/pages/SchoolDetails"));
const Categories = lazy(() => import("../admin/pages/Categories"));
const QuestionPapers = lazy(() => import("../admin/pages/QuestionPapers"));

function AppRoutes() {
  const isOnline = useOnlineStatus();

  if (!isOnline) {
    return <OfflineScreen />;
  }

  return (
    <Suspense fallback={<p className="p-8 text-muted">Loading…</p>}>
    <Routes>
      <Route path="/" element={<AppLayout />}>
        <Route index element={<Home />} />
        <Route path="courses" element={<Courses />} />
        <Route path="courses/:id/payment" element={<CoursePayment />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="quiz/:id" element={<TakeTest />} />
        <Route path="quiz/result/:id" element={<QuizResult />} />
        <Route path="about" element={<About />} />
        <Route path="enquire" element={<Enquire />} />
      </Route>

      <Route element={<AuthLayout />}>
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
      </Route>

      <Route element={<ProtectedAdminRoute />}>
        <Route path="/admin" element={<AdminLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="dashboard" element={<Dashboard />} />

          <Route path="users" element={<Users />} />
          <Route path="teams" element={<Teams />} />
          <Route path="students" element={<Students />} />

          <Route path="courses" element={<AdminCourses />} />
          <Route path="courses/new" element={<AdminCourseForm />} />
          <Route path="courses/:id/edit" element={<AdminCourseForm />} />

          <Route path="schools" element={<Schools />} />
          <Route path="schools/new" element={<SchoolForm />} />
          <Route path="schools/:id" element={<SchoolDetails />} />
          <Route path="schools/:id/edit" element={<SchoolForm />} />

          <Route path="categories" element={<Categories />} />

          <Route path="questions" element={<Questions />} />
          <Route path="question-papers" element={<QuestionPapers />} />

          <Route path="quizzes" element={<Quizzes />} />
          <Route path="quizzes/new" element={<QuizForm />} />
          <Route path="quizzes/:id/edit" element={<QuizForm />} />

          <Route path="coupons" element={<Coupons />} />
          <Route path="coupons/new" element={<CouponForm />} />
          <Route path="coupons/:id/edit" element={<CouponForm />} />

          <Route path="enquiries" element={<Enquiries />} />
        </Route>
      </Route>
    </Routes>
    </Suspense>
  );
}

export default AppRoutes;
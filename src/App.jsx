import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { AppProvider } from "./hooks/useAppStore";
import Toast from "./components/Toast";

// Shared
import Layout from "./Layout";
import LandingPage from "./pages/LandingPage";
import CourseList from "./pages/shared/CourseList";
import Forum from "./pages/shared/Forum";
import ForumThread from "./pages/shared/ForumThread";
import Profile from "./pages/shared/Profile";
import Settings from "./pages/shared/Settings";

// Student
import StudentDashboard from "./pages/student/StudentDashboard";
import CourseDetail from "./pages/student/CourseDetail";
import LessonContent from "./pages/student/LessonContent";
import AssignmentSubmission from "./pages/student/AssignmentSubmission";
import QuizPage from "./pages/student/QuizPage";
import MyGrades from "./pages/student/MyGrades";
import StudentJournal from "./pages/student/StudentJournal";
import StudentPortfolio from "./pages/student/StudentPortfolio";

import TeacherDashboard from "./pages/teacher/TeacherDashboard";
import MaterialManagement from "./pages/teacher/MaterialManagement";
import AssignmentManagement from "./pages/teacher/AssignmentManagement";
import GradeManagement from "./pages/teacher/GradeManagement";
import QuizBuilder from "./pages/teacher/QuizBuilder";
import AttendanceManagement from "./pages/teacher/AttendanceManagement";
import TeacherJournalReview from "./pages/teacher/TeacherJournalReview";

// Admin
import AdminDashboard from "./pages/admin/AdminDashboard";
import UserManagement from "./pages/admin/UserManagement";

function App() {
  return (
    <AppProvider>
      <Router>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          
          <Route element={<Layout />}>
            {/* Student Routes */}
            <Route path="/student-dashboard" element={<StudentDashboard />} />
            <Route path="/courses/:courseId" element={<CourseDetail />} />
            <Route path="/courses/:courseId/lesson/:materialId" element={<LessonContent />} />
            <Route path="/assignments/:assignmentId" element={<AssignmentSubmission />} />
            <Route path="/quiz/:quizId" element={<QuizPage />} />
            <Route path="/my-grades" element={<MyGrades />} />
            <Route path="/journal" element={<StudentJournal />} />
            <Route path="/portfolio" element={<StudentPortfolio />} />

            {/* Teacher Routes */}
            <Route path="/teacher-dashboard" element={<TeacherDashboard />} />
            <Route path="/teacher/materials" element={<MaterialManagement />} />
            <Route path="/teacher/assignments" element={<AssignmentManagement />} />
            <Route path="/teacher/grades" element={<GradeManagement />} />
            <Route path="/teacher/quiz-builder" element={<QuizBuilder />} />
            <Route path="/teacher/attendance/:courseId" element={<AttendanceManagement />} />
            <Route path="/teacher/journal-review" element={<TeacherJournalReview />} />

            {/* Admin Routes */}
            <Route path="/admin-dashboard" element={<AdminDashboard />} />
            <Route path="/users" element={<UserManagement />} />

            {/* Shared Routes inside Layout */}
            <Route path="/courses" element={<CourseList />} />
            <Route path="/forum" element={<Forum />} />
            <Route path="/forum/:threadId" element={<ForumThread />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
        </Routes>
        <Toast />
      </Router>
    </AppProvider>
  );
}

export default App;

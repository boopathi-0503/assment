import { Routes, Route, Navigate } from "react-router-dom";
import Layouts from "./components/Layouts";
import Home from "./Pages/Home.jsx";
import Students from "./Pages/Students.jsx";
import Subjects from "./Pages/Subjects.jsx";
import SubjectForm from "./Pages/SubjectForm.jsx";
import StudentForm from "./Pages/StudentForm.jsx";
import Login from "./Pages/Login.jsx";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layouts />}>
        <Route index element={<Navigate to="/home" replace />} />
        <Route path="/home" element={<Home />} />
        <Route path="/login" element={<Login />} />

        { /* <Route path="/subjects/add" element={<SubjectForm />} /> */}
         

        <Route path="/subjects" element={<Subjects />} />
        <Route path="/subjects/add" element={<SubjectForm />} />
        <Route path="/subjects/edit" element={<SubjectForm />} /> 
        <Route path="/students" element={<Students />} />
        <Route path="/students/add" element={<StudentForm />} />
        <Route path="/students/edit/:studentId" element={<StudentForm />} /> 
      </Route>
    </Routes>
  );
}

export default App;


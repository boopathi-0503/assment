import React, { useEffect, useState } from 'react'
import { Link, Links, useNavigate, useParams } from 'react-router-dom'
import api from "../Api/Api.js"

const StudentForm = () => {

  const [studentData, setStudentData] = useState({
    studentName: "",
    rollNo: "",
    department: "",
    batch: "",
    studentEmail: "",
    semester: "",
    gender: "",
  });

  const navigate = useNavigate();
  const { studentId } = useParams();
  const editMode = !!studentId;

  const handleChange = (e) => {
    setStudentData({
      ...studentData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      if (editMode) {
        await api.put(`/students/${studentId}`, studentData);
      } else {
        await api.post("/students", studentData);
      }

      navigate("/students");

    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    if (!editMode) return;

    const fetchStudent = async () => {
      try {
        const res = await api.get(`/students/${studentId}`);

        const student = res.data.student || res.data.students || res.data;

        if (student) {
          setStudentData({
            studentName: student.studentName || "",
            rollNo: student.rollNo || "",
            department: student.department || "",
            batch: student.batch || "",
            studentEmail: student.studentEmail || "",
            semester: student.semester || "",
            gender: student.gender || "",
          });
        }

      } catch (error) {
        console.error("Error fetching student:", error);
      }
    };

    fetchStudent();
  }, [studentId, editMode]);


  return (
    <div className="max-w-5xl mx-auto space-y-6 bg-white p-8 rounded-lg shadow-sm border border-gray-200">

      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          {editMode ? "Edit Student Details" : "Add New Student"}
        </h2>

        <Link to="/students" className="text-blue-600 hover:underline text-sm font-medium">
          ← Back to Students
        </Link>
      </div>

      <form className="space-y-5" onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="sm:col-span-2">
            <label className="block text-gray-800 font-medium mb-1 text-left">
              Student Name
            </label>

            <input type="text" placeholder="Enter student name" name="studentName" value={studentData.studentName} onChange={handleChange}            className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Roll No
            </label>

            <input type="number" placeholder="Enter roll number" name="rollNo" value={studentData.rollNo} onChange={handleChange}          className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Department
            </label>

            <input type="text" placeholder="Enter department" name="department" value={studentData.department} onChange={handleChange}             className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Batch
            </label>

            <input  type="text" placeholder="Enter batch" name="batch" value={studentData.batch} onChange={handleChange}            className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Email
            </label>

            <input type="email" placeholder="Enter email" name="studentEmail" value={studentData.studentEmail} onChange={handleChange}       className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Semester
            </label>
            <input type="number"placeholder="Enter semester" name="semester" value={studentData.semester} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left"> Gender </label>

            <select
              name="gender" value={studentData.gender} onChange={handleChange} className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700 placeholder:text-gray-500" placeholder="Select gender"
            >
              
              <option value="male">Male</option>    
              <option value="female">Female</option>
              <option value="other">Other</option>
            </select>
          </div>

        </div>

        <div className="pt-4 flex justify-end gap-3">
          <Link to="/students" className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2.5 px-3 rounded border border-gray-300 font-medium transition-all"  > Cancel
          </Link>

          <button type="submit" className="bg-blue-600 hover:bg-blue-800 text-white py-2.5 px-3 rounded font-medium transition-all"> {editMode ? "Update Student" : "Add Student"}
          </button>
        </div>
      </form>
    </div>
  );
};

export default StudentForm;
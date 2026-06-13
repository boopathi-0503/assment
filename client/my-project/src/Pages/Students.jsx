import React, { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import api from '../Api/Api.js'

const Students = () => {
  const [students, setStudents] = useState([]);

  const fetchStudents = async () => {
    try {
      const res = await api.get("/students");

      const studentData = res.data.students || res.data || [];
      setStudents(studentData);
    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchStudents();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/students/${id}`);
      fetchStudents();
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200">
      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-4 gap-4">
        <h2 className="text-2xl font-bold text-[#1e231a]">Students Details</h2>

        <Link
          to="/students/add"
          className="bg-blue-600 hover:bg-blue-800 text-white px-5 py-2.5 rounded transition-colors whitespace-nowrap"
        >
          + Add New Student
        </Link>
      </div>

      <div className="overflow-x-auto border border-gray-200 rounded-md">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-gray-200">
              <th className="border border-gray-300 text-[#162607] px-3 py-3">#</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Name</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Roll No</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Department</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Batch</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Email</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Semester</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Gender</th>
              <th className="border border-gray-300 text-[#162607] px-3 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {students.length > 0 ? (
              students.map((student, index) => (
                <tr key={student.id} className="hover:bg-gray-50">
                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {index + 1}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.studentName}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.rollNo}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.department}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.batch}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.studentEmail}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.semester}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    {student.gender}
                  </td>

                  <td className="border border-gray-300 px-3 py-3 text-gray-700">
                    <Link
                      to={`/students/edit/${student.id}`}
                      className="text-blue-600 hover:text-blue-800"
                    >
                      Edit
                    </Link>

                    <button className="text-red-600 hover:text-red-800 ml-4">
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="7"
                  className="text-center py-4 text-gray-500"
                >
                  No students available.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Students;
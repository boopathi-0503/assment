import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../Api/Api.js";

const Subjects = () => {
  const [subjects, setSubjects] = useState([]);

  const fetchSubjects = async () => {
    try {
      const res = await api.get("/subjects");

      const subjectData = res.data.subjects || res.data || [];
      setSubjects(subjectData);

    } catch (error) {
      console.log(error.message);
    }
  };

  useEffect(() => {
    fetchSubjects();
  }, []);

  const handleDelete = async (id) => {
    try {
      await api.delete(`/subjects/${id}`);
      fetchSubjects();
    } catch (error) {
      console.log(error.message);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6 bg-white p-6 rounded-lg shadow-sm border border-gray-200">

      <div className="flex flex-col sm:flex-row items-center justify-between border-b border-gray-200 pb-4 gap-4">
        <h2 className="text-2xl font-bold text-gray-900">
          Subjects Details
        </h2>

        <Link
          to="/subjects/add"
          className="bg-blue-600 hover:bg-blue-800 text-white px-5 py-2.5 rounded transition-colors whitespace-nowrap"
        >
          + Add New Subject
        </Link>
      </div>

      <div className="overflow-x-auto border border-gray-200 rounded-md">
        <table className="w-full text-left border-collapse">

          <thead>
            <tr className="bg-gray-100">
              <th className="border border-gray-300 px-4 py-3">#</th>
              <th className="border border-gray-300 px-4 py-3">Subject Name</th>
              <th className="border border-gray-300 px-4 py-3">Subject Code</th>
              <th className="border border-gray-300 px-4 py-3">Credits</th>
              <th className="border border-gray-300 px-4 py-3">Department</th>
              <th className="border border-gray-300 px-4 py-3">Faculty Name</th>
              <th className="border border-gray-300 px-4 py-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {subjects.length > 0 ? (
              subjects.map((subject, index) => (
                <tr
                  key={subject._id}
                  className="hover:bg-gray-50"
                >
                  <td className="border border-gray-300 px-4 py-3">
                    {index + 1}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {subject.name}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {subject.code}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {subject.credits}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {subject.department}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    {subject.facultyName}
                  </td>

                  <td className="border border-gray-300 px-4 py-3">
                    <Link
                      to={`/subjects/edit/${subject._id}`}
                      className="text-blue-600 hover:text-blue-800 mr-4"
                    >
                      Edit
                    </Link>

                    <button
                      onClick={() => handleDelete(subject._id)}
                      className="text-red-600 hover:text-red-800"
                    >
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
                  No subjects available.
                </td>
              </tr>
            )}
          </tbody>

        </table>
      </div>
    </div>
  );
};

export default Subjects;
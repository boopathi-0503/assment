import React, { useEffect, useState } from 'react'
import { Link, Links, useNavigate, useParams } from 'react-router-dom'
import api from "../Api/Api.js"

  const SubjectForm = () => {

  const [subjectData, setSubjectData] = React.useState({});

  const initialData = {
    subjectName: "",
    subjectCode: "",
    department: "",
    batch: "",
    studentEmail: "",
    semester: "",
    gender: ""
  };

  React.useEffect(() => {
    setSubjectData(initialData);
  }, []);

  const handleChange = (e) => {
      const { name, value } = e.target;
      setSubjectData((prevData) => ({...prevData,[name]: value
      }));
  };

    const handleSubmit = async (e) => {
        e.preventDefault();
        const formData = new FormData(e.target);
        const subjectData = Object.fromEntries(formData);
        
        try {
          if (editMode) {
            await api.put(`/subjects/${subjectId}`, subjectData);
          } else {
            await api.post("/subjects", subjectData);
            setSubjectData(initialData);
          }
        } catch (error) {
            console.error("Error adding subject:", error);
        }
    };


    useEffect(() => {
        if (editMode) {
            const fetchSubjectData = async () => {  
                try {
                    const response = await api.get(`/subjects/${subjectId}`);
                    //setSubjectData(response.data);
                    const { subjectName, subjectCode, department, batch, studentEmail, semester, gender } = response.data;
                    setSubjectData({ subjectName : subjectName, subjectCode : subjectCode, department : department,  });

                } catch (error) {
                    console.error("Error fetching subject data:", error);
                } 
            };
            fetchSubjectData();
        }
    }, [editMode, subjectId]);
  return (
    <div className="max-w-5xl mx-auto space-y-6 bg-white p-8 rounded-lg shadow-sm border border-gray-200">

      <div className="flex items-center justify-between border-b pb-4">
        <h2 className="text-2xl font-bold text-gray-800">
          Add New Subject
        </h2>

        <Link
          to="/subjects"
          className="text-blue-600 hover:underline text-sm font-medium"
        >
          ← Back to Subjects
        </Link>
      </div>

      <form className="space-y-5">

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">

          <div className="sm:col-span-2">
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Subject Name
            </label>

            <input
              type="text"
              placeholder="Enter subject name"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Subject Code
            </label>

            <input
              type="text"
              placeholder="Enter subject code"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Department
            </label>

            <input
              type="text"
              placeholder="Enter department"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Credits
            </label>

            <input
              type="number"
              placeholder="Enter credits"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

          <div>
            <label className="block text-gray-700 font-medium mb-1 text-left">
              Faculty Name
            </label>

            <input
              type="text"
              placeholder="Enter faculty name"
              className="w-full border border-gray-300 rounded-md px-4 py-2.5 focus:outline-none focus:border-blue-500 bg-gray-100 text-gray-700"
            />
          </div>

        </div>

        <div className="pt-4 flex justify-end gap-3">
          <Link
            to="/subjects"
            className="bg-gray-100 hover:bg-gray-200 text-gray-800 py-2.5 px-3 rounded border border-gray-300 font-medium transition-all"
          >
            Cancel
          </Link>

          <button
            type="submit"
            className="bg-blue-600 hover:bg-blue-800 text-white py-2.5 px-3 rounded font-medium transition-all"
          >
            Add Subject
          </button>
        </div>

      </form>
    </div>
  );
};

export default SubjectForm;
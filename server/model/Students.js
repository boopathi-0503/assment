import mongoose from "mongoose";

const studentSchema = new mongoose.Schema(
    {
        studentName: {
            type: String,
            required: [true, "Please provide student name"]
        },
        rollNo:{
            type: Number,
            required: [true, "Please provide student roll number"],
            unique: true,
            trim: true
        },
        department:{
            type: String,
            required: [true, "Please provide student department"]
        },
        batch:{
            type: Number,
            required: [true, "Please provide student batch"]
        },
        studentEmail: {  
            type: String,
            required: [true, "Please provide student email"]
        },
        semester:{
            type: Number,
            required: [true, "Please provide student semester"]
        },
        gender:{
            type: String,
            required: [true, "Please provide student gender"]
        }

    }
);


export default mongoose.model("Student", studentSchema)
            


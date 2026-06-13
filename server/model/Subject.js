import mongoose from "mongoose";

const subjectSchema = new mongoose.Schema(
    {
        subjectName:{
            type:String,
            required:[true, "Subject Title is Required"]
        },
        subjectCode:{
            type:String,
            unique:true,
            required:[true, "Subject Code is Required"]
        },
        department:{
            type:String,
            required:[true, "Department Title is Required"]
        },
        credits:{
            type:Number,
            required:[true, "Credits Title is Required"],
        },
        facultyName:{
            type:String,
            required:[true, "Faculty Name is Required"]
        }
        
    }
);

export default mongoose.model("subject",subjectSchema)
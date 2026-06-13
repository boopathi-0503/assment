import Students from "../Model/Students.js"
import students from "../Model/Students.js"



export const createStudent = async(req,res)=>{
    try{
        const {studentName, rollNo, department, batch, studentEmail, semester, gender }= req.body
        const rollNoExist = await Students.findOne({rollNo})  

        if(rollNoExist){
            return res.status(401).json({message:" A student with this roll number already exists"})
        }

        const student = Students.create({
            studentName,
            rollNo,
            department,
            batch,
            studentEmail,
            semester,
            gender
        })

        res.status(201).json({message:"Student is Added Successfully"})
    }catch(err){
        
        res.status(500).json({message: err.message})
    }
}

export const getAllStudents = async(req,res)=>{
    try{
        
        const students = await Students.find().sort({createdAt: -1})
        res.status(201).json({students})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export const getOneStudent = async(req,res)=>{

    try{
        const student = await Students.findById(req.params.id)
        res.status(200).json({student})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export const UpdateOne = async(req,res)=>{
    
    try{
        const student = await Students.findByIdAndUpdate(req.params.id,req.body, {returnDocument:"after"})
        res.status(200).json({student})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}

export const deleteOne = async(req,res)=>{
    try{

        const student = await Students.findByIdAndDelete(req.params.id,req.body, {returnDocument:"after"})
        res.status(200).json({message:"Student is Deleted Successfully"})

    }catch(err){
        res.status(500).json({message: err.message})
    }
}
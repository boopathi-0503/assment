import subjects from "../Model/Subject.js"

export const createSubject = async(req,res)=>{
    try{
        
        const {subjectName, subjectCode, department, credits, facultyName}= req.body

        const subjectone =  subjects.create({
            subjectName,
            subjectCode,
            department,
            credits,
            facultyName
        })

        res.status(201).json({message:"Subject Created"})
    }catch(err){
        // console.log(err.message)
        res.status(500).json({err})
    }
}

export const getAllSubjects = async(req,res)=>{
    try{
        
        const Subjects = await subjects.find().sort({createdAt: -1})
        res.status(201).json({Subjects})

    }catch(err){
        res.status(500).json({err})
    }
}

export const getOneSubject = async(req,res)=>{

    try{
        const subject = await subjects.findById(req.params.id)
        res.status(200).json({Subject: subject})

    }catch(err){
        res.status(500).json({err})
    }
}

export const UpdateOne = async(req,res)=>{
    
    try{
        const subject = await subjects.findByIdAndUpdate(req.params.id,req.body, {returnDocument:"after"})
        res.status(200).json({subject})

    }catch(err){
        res.status(500).json({err})
    }
}

export const deleteOne = async(req,res)=>{
    try{

        const subject = await subjects.findByIdAndDelete(req.params.id)

        res.status(200).json({subject})

    }catch(err){
        res.status(500).json({err})
    }
}
import express from "express"
import { createStudent, deleteOne, getAllStudents, getOneStudent, UpdateOne } from "../controller/students.js"

const router = express.Router()

router.route("/").post(createStudent)
.get(getAllStudents)


router.route("/:id").get(getOneStudent)
.put(UpdateOne)
.delete(deleteOne)





export default router
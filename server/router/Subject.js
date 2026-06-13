import express from "express"
import { createSubject, getAllSubjects, getOneSubject, UpdateOne, deleteOne } from "../controller/subject.js"

const router = express.Router()

router.route("/").post(createSubject)
.get(getAllSubjects)


router.route("/:id").get(getOneSubject)
.put(UpdateOne)
.delete(deleteOne)



export default router
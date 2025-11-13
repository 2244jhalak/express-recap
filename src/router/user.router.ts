import  { Router } from "express";
import { createUser, deleteUser, getAllUsers, updateUser } from "./user.crud";


const router= Router()

router.post("/", createUser),
router.get("/", getAllUsers),
router.patch("/:id", updateUser),
router.delete("/:id", deleteUser)

export default router


import { ObjectId } from "mongodb";
import { userCollection } from "../app/server";
import  { Request, Response } from "express";




export const createUser= async (req: Request,res: Response) => {

    try {
        const user= req.body;
        const find= await userCollection.findOne( { email: user.email })
        if(find){
            res.status(404).json({message: "User already in db"})
          
        }
        else{
            const result= await userCollection.insertOne(user)
            res.status(201).json({result, message: "User created"})

        }
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Failed to create user"}) 
        
    }

}

export const getAllUsers= async (req: Request, res: Response) => {
    try {
        const result= await userCollection.find().toArray()
        res.status(200).json({result, message: "All users are here"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Failed to fetch all user"}) 
        
    }
}
export const updateUser= async (req: Request, res: Response) => {
    try {
        const {id}= req.params;
        const updatedField= req.body;
        const result= await userCollection.updateOne(
            { _id: new ObjectId(id) },
            { $set: updatedField }
        )
        if(result.matchedCount === 0)
            return res.status(404).json({message: "No user found"})
        res.status(200).json({result, message: "Users update successfully"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Failed"}) 
        
    }
}
export const deleteUser= async (req: Request, res: Response) => {
    try {
        const {id}= req.params;
        
        const result= await userCollection.deleteOne(
            { _id: new ObjectId(id) }
        )
        if(result.deletedCount === 0)
            return res.status(404).json({message: "No user found"})
        res.status(200).json({result, message: "Users delete successfully"})
        
    } catch (error) {
        console.log(error);
        res.status(500).json({message: "Failed"}) 
        
    }
}

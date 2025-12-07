import { Request, Response } from "express";
import { userService } from "./user.service";

const createUser = async (req: Request, res: Response) => {
  const { name, email,  } = req.body;

  if (!name || !email) {
    return res.status(400).json({
      success: false,
      message: "name and email are required",
    });
  }

  try {
    const result = await userService.createUser(req.body);

    console.log("Inserted User:", result.rows[0]);

    return res.status(201).json({
      success: true,
      data: result.rows[0],
      message: "User inserted successfully",
    });
  } catch (err: any) {
    console.error("DB ERROR =>", err);

    return res.status(500).json({
      success: false,
      error: "Internal Server Error",
      message: err.message,
    });
  }
};

const getUser = async (req: Request, res: Response) =>{
  try{

    const result = await userService.getUser();
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: result.rows
    })





  }catch(err: any){
    console.error("DB ERROR =>", err);
  }
}


const singleUser = async (req: Request, res: Response) =>{
  try{
    const {id} = req.params;
    const result = await userService.getSingleUser(id || "");
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: result.rows
    })





  }catch(err: any){
    console.error("DB ERROR =>", err);
  }
}




const putSingleUser = async (req: Request, res: Response) =>{
  try{
    const {id} = req.params;
    const {name, email} = req.body;
    const result = await userService.putSingleUser(name, email, id as string);
    res.status(200).json({
      success: true,
      message: "Users fetched successfully",
      data: result.rows
    })





  }catch(err: any){
    console.error("DB ERROR =>", err);
  }
}



const deleteUser = async (req: Request, res: Response) => {

  try {
    const result = await userService.deleteUser(req.params.id as string);

    if (result.rowCount === 0) {
      res.status(404).json({
        success: false,
        message: "User not found",
      });
    } else {
      res.status(200).json({
        success: true,
        message: "User deleted successfully",
        data: result.rows,
      });
    }
  } catch (err: any) {
    res.status(500).json({
      success: false,
      message: err.message,
    });
  }
}



export const userController = {
    createUser, getUser, singleUser, putSingleUser, deleteUser,
}
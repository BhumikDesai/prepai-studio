import { Request, Response } from "express";
import User from "../models/user";

export const getProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await User.findById(
      (req as any).user.id
    ).select("-password");

    res.status(200).json(user);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to get profile",
    });
  }
};
export const updateProfile = async (
  req: Request,
  res: Response
) => {
  try {
    const user = await User.findByIdAndUpdate(
      (req as any).user.id,
      req.body,
      {
        new: true,
      }
    ).select("-password");

    res.status(200).json(user);

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Failed to update profile",
    });
  }
};
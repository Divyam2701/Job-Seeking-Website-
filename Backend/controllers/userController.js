import { asyncHandler } from "../utils/asyncHandler.js";
import { User } from "../models/userSchema.js";
import AppError, { badRequest, forbidden, notFound } from "../utils/AppError.js";
import {sendToken} from '../utils/jwtToken.js'


export const getUser = (req, res, next) => {
  const user = req.user;
  res.status(200).json({
    success: true,
    user,
  });
};
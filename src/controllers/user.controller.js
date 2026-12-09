import asyncHandler from "../utils/asyncHandler.js";
import ApiError from "../utils/ApiError.js";

import {User} from "../models/user.model.js"
import {uploadOnCloudinary} from "../utils/cloudinary.js";
import {upload} from "../middlewares/multer.middleware.js";
import ApiResponse from "../utils/ApiResponse.js";
const registerUser = asyncHandler(async (req,res) => {
    // get user details from frontend
    // validation - not empty
    // check if user alredy exist
    // check for images,avatar
    // upload them on cloudinary
    // create user object - create entry in db
    // remove passwd and refresh token filed from response
    // check for user creation
    // return res

   const {fullName,email,userName,password} = req.body
   console.log("Email:",email)

   if (fullName === "") {
    throw new ApiError(400,"Fullname is required")
   }

   if ([fullName,email,userName,password].some((field) => field?.trim() === "")) {
    throw new ApiError(400,"All fields are required")
   }

 const existeduser =  User.findOne({
    $or:[{userName},{email}]
   })

   if(existeduser){
    throw new ApiError(409,"User with email or username alreay exist")
   }

    const avatarLocalPath = req.files?.avatar[0]?.path

 const coverImageLocalpath = req.files?.coverImage[0]?.path

if (!avatarLocalPath) {
    throw new ApiError(400,"Avatar File is Required")
}
const avatar =  await uploadOnCloudinary(avatarLocalPath)

const coverImage =  await uploadOnCloudinary(coverImageLocalpath)

if (!avatar) {
     throw new ApiError(400,"Avatar File is Required")
}

const user = await User.create({
    fullName,
    avatar:avatar.url,
    coverImage:coverImage?.url || "",
    email,
    password,
    userName:userName.toLowerCase()
})
const createduser = await User.findById(user._id).select(
    "-password -refreshToken"
)

if(!createduser){
    throw new ApiError(500,"Something Went Wrong While Registering The User")
}

return res.status(201).json(new ApiResponse(200, createduser, "User Registered SuccessFully"))

})

export default registerUser
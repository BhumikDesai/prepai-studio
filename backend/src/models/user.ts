import mongoose, { Schema, Document } from "mongoose";

export interface IUser extends Document {
  name: string;
  email: string;
  password: string;

  phone?: string;
  bio?: string;
  targetRole?: string;
  experience?: string;
  company?: string;
  linkedin?: string;
  github?: string;
  portfolio?: string;
  college?: string;
  degree?: string;
  cgpa?: number;
  graduationYear?: string;
  location?: string;
}

const UserSchema = new Schema(
  {
    name: {
      type: String,
      required: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
    },

    password: {
      type: String,
      required: true,
    },

    phone: String,
    bio: String,
    targetRole: String,
    experience: String,
    company: String,
    linkedin: String,
    github: String,
    portfolio: String,
    college: String,
    degree: String,
    cgpa: Number,
    graduationYear: String,
    location: String,
  },
  {
    timestamps: true,
  }
);

export default mongoose.model<IUser>("User", UserSchema);
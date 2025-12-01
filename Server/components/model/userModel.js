import mongoose from "mongoose";

const UserSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
    },
    lastName: {
      type: String,
    },
    username: {
      type: String,
      unique: true,
      required: true,
    },
    password: {     
      type: String,
      required: true,
    },
  }
);

export default mongoose.models.Users || mongoose.model("Users", UserSchema);

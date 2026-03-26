import mongoose, { Schema, model, models } from "mongoose";

const UserSchema = new Schema({
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["user", "admin"], default: "user" }, // Rol ayrımı
    phone: { type: String },
    resetCode: { type: String, default: null },
    resetCodeExpires: { type: Date, default: null },
    favorites: [{ type: String }]
});

const User = models.User || model("User", UserSchema);
export default User;
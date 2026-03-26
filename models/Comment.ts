import mongoose, { Schema, model, models } from "mongoose";

const CommentSchema = new Schema({
    carId: { type: String, required: true }, // Hangi araca yapıldı?
    userName: { type: String, required: true },
    userEmail: { type: String, required: true },
    text: { type: String, required: true },
    rating: { type: Number, required: true, min: 1, max: 5 }, // 1-5 yıldız
    date: { type: Date, default: Date.now }
});

const Comment = models.Comment || model("Comment", CommentSchema);
export default Comment;
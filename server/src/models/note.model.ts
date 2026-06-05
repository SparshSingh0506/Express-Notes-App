import mongoose from "mongoose";

const noteSchema = new mongoose.Schema(
  {
    title: {
      type: String,
      required: [true, 'A note must have a title'],
      trim: true,
      maxlength: [100, 'Title cannot exceed 100 characters']
    },

    content: {
      type: String,
    }
  },
  {
    timestamps: true
  }
)

export default mongoose.model("Note", noteSchema);
// model is used to allow CRUD operations on the db
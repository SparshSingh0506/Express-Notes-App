import express from "express";
import noteModel from "./models/note.model";

const app = express();
app.use(express.json()); // Global middleware to parse incoming JSON bodies

app.post('/notes', async (req, res) => {
  const userNote = req.body;

  await noteModel.create({
    title: userNote.title,
    content: userNote.content
  });

  res.status(201).json({
    message: "Note Created"
  });
});

app.get('/notes', async (req, res) => {
  const allNotes = await noteModel.find();

  res.status(200).json({
    message: "All notes fetched successfuly",
    notes: allNotes
  });
});

app.delete('/notes/:id', async (req, res) => {
  const id = req.params.id;

  await noteModel.findByIdAndDelete({
    _id: id
  });

  res.status(200).json({
    message: "Note delete Successfuly"
  });
});

export default app;
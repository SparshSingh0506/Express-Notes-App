import express from "express";
import noteModel from "./models/note.model";

const app = express();
app.use(express.json()); // Global middleware to parse incoming JSON bodies



export default app;
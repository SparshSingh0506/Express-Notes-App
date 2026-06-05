import 'dotenv/config';

import app from "./app";
import connectDB from "./db/db";

connectDB();

const PORT = process.env.PORT;

app.listen(PORT, () => {
  console.log(`Server started at port ${PORT}`);
});
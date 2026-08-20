import connectDb from "./config/db.js";
import app from "./app.js";

connectDb();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});

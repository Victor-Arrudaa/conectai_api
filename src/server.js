import express from "express";
import router from "./routes/userRoutes.js";
import { testDbConnection } from "./db/db.js";

const PORT = process.env.PORT || 3000;

const app = express();

app.use(express.json());
app.use("/users", router);

app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});
testDbConnection();
export default app;

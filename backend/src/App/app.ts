import express from "express";
import cors from "cors"
import route from "../route/route";

const app = express();
app.use(express.json());
app.use(cors());

app.use("/api/events", route);
export default app;
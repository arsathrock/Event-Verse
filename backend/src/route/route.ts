

import express from "express";
import { getAllEvent , addEvent,updateEventController , delEventController } from "../Controller/eventController";

const route = express.Router();

route.get("/", getAllEvent);
route.post("/add", addEvent);
route.put("/:id", updateEventController);
route.delete("/del/:id", delEventController)
export default route;
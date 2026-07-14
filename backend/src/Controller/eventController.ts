import { Request, Response } from "express";
import {allGetEvent,addEventService,updateEventService,delEventService,
} from "../services/eventService";
import { eventSchema } from "../Schema/eventschema";


export const getAllEvent = async (req: Request, res: Response) => {

  console.log(req.body);
  try {

    const events = await allGetEvent();

    return res.status(200).json({
      success: true,
      message: "Successfully fetched all events",
      data: events,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const addEvent = async (req: Request, res: Response) => {
  console.log("BODY:", req.body);

  const validation = eventSchema.safeParse(req.body);

  if (!validation.success) {
    console.log(validation.error.format());

    return res.status(400).json({
      success: false,
      errors: validation.error.format(),
    });
  }

  console.log("Validation Passed");

  const newEvent = await addEventService(validation.data);

  return res.status(201).json(newEvent);
};

export const updateEventController = async (req: Request, res: Response) => {

    console.log(req.body);

  try {
    const { id } = req.params;
    const {deviceId } = req.body

    const validation = eventSchema.safeParse(req.body);

 if (!validation.success) {
  console.log(validation.error.flatten());

  return res.status(400).json({
    success: false,
    message: "Validation Failed",
    errors: validation.error.flatten(),
  });
}

    const updatedEvent = await updateEventService(id as string, validation.data , deviceId);

    if (!updatedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event updated successfully",
      data: updatedEvent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};


export const delEventController = async (req: Request, res: Response) => {

    console.log(req.body);

  try {
    const { id } = req.params;
    const {deviceId}  = req.body 

    const deletedEvent = await delEventService(id as string , deviceId);

    if (!deletedEvent) {
      return res.status(404).json({
        success: false,
        message: "Event not found",
      });
    }

    return res.status(200).json({
      success: true,
      message: "Event deleted successfully",
      data: deletedEvent,
    });
  } catch (error) {
    return res.status(500).json({
      success: false,
      message: "Internal Server Error",
    });
  }
};
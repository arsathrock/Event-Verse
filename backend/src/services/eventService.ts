
import { allEventInterface } from "../Schema/eventschema";
import { Event } from "../model/model";

type EventCreateInput = Parameters<typeof Event.create>[0];

const sanitizeForMongoose = <T extends Record<string, unknown>>(data: T): T => {
  return Object.fromEntries(
    Object.entries(data).filter(([, value]) => value !== undefined)
  ) as T;
};

export const allGetEvent = async () => {
  return await Event.find();
};

export const addEventService = async (event: allEventInterface) => {
  const cleanEvent = sanitizeForMongoose(event) as EventCreateInput;
  return await Event.create(cleanEvent);
};

export const updateEventService = async (id: string, updateEvent: allEventInterface ,  deviceId: string
 ) => {
  const cleanUpdate = sanitizeForMongoose(updateEvent) as EventCreateInput;
  return await Event.findOneAndUpdate(
    {
        _id: id,
        deviceId,
    },
    cleanUpdate,
    {
        new: true,
    }
)};


export const delEventService = async (
  id: string,
  deviceId: string
) => {

  const event = await Event.findById(id);

  if (!event) {
    throw new Error("Event not found");
  }

  if (event.deviceId !== deviceId) {
    throw new Error("Unauthorized");
  }

  await event.deleteOne();

  return event;
};

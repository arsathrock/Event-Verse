


const API_URL = import.meta.env.VITE_API_URL;

// GET
export const getAllEvents = async () => {
    const response = await fetch(API_URL);

    if (!response.ok) {
        throw new Error("Failed to fetch events");
    }

    return await response.json();
};

// POST
export const createEvent = async (event: any) => {
    const response = await fetch(`${API_URL}/add`, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify(event),
    });

    if (!response.ok) {
        throw new Error("Failed to create event");
    }

    return await response.json();
};

// PUT
export const updateEvent = async (
  id: string,
  event: any,
  deviceId: string
) => {

  return fetch(`${API_URL}/${id}`, {
    method: "PUT",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      ...event,
      deviceId,
    }),
  });

};

// DELETE
export const deleteEvent = async (
  id: string,
  deviceId: string
) => {
  return fetch(`${API_URL}/del/${id}`, {
    method: "DELETE",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({ deviceId }),
  });
};



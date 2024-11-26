const BASE_URL = 'https://eatnmeet.onrender.com/api';

export async function CreateUser(url: string, data: any) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok)
    throw new Error(response.statusText);
  return await response.json();
}
export async function LoginUser(url: string, email: string, password: string) {
  try {
    const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user_email: email, user_password: password })
    });
    if (!response.ok) {
      throw new Error(response.statusText);
    }
    return await response.json();
  } catch (error) {
    console.log(error);
  }
}
export async function GetUsersEvents(url: string, id: string) {
  try {
    const response = await fetch(`${BASE_URL}/${url}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching events for user", id);
    throw new Error("An error occurred while fetching events. Please try again later.");
  }
}
export async function GetUser(url: string, id: string) {
  try {
    const response = await fetch(`${BASE_URL}/${url}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });

    if (!response.ok) {
      throw new Error(`Failed to fetch user: ${response.statusText}`);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching user:", error);
    throw new Error("An error occurred while fetching the user. Please try again later.");
  }
}
export async function UpdateUser(url: string, id: string, data: any) {
  try {
    const response = await fetch(`${BASE_URL}/${url}/${id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(data),
    });
    
    if (!response.ok)
      throw new Error(`Failed to update user's data: ${response.statusText}`);
    return await response.json();
  } catch (error) {
    console.error("Error Editing user:", error);
    throw new Error("An error occurred while editing the user's data. Please try again later.");
  }
}
export async function CreateEvent(url: string, data: any) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok)
    throw new Error(response.statusText);
  return await response.json();
}
export async function RemoveParticipantFromEvent(url: string, eventId: string, userId: any) {
  console.log(eventId, userId);
  try {
    const response = await fetch(`${BASE_URL}/${url}/${eventId}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({_id:userId}),
    });
    if (!response.ok) { throw new Error(response.statusText); }
    return await response.json();
  } catch (error) {
    console.error("Error removing user from event:", error);
    throw new Error("An error occurred while removing user from event. Please try again later.");
  }
}
export async function GetEvents(url: string) {
  try {
    const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch events: ${response.statusText}`);
    }
    let data = await response.json();
    return data.events.filter((event: any) => new Date(event.event_date) > new Date());
  } catch (error) {
    console.error("Error fetching events:", error);
    throw new Error("An error occurred while fetching events. Please try again later.");
  }
}
export async function GetEvent(url: string, id: string) {
  try {
    const response = await fetch(`${BASE_URL}/${url}/${id}`, {
      method: 'GET',
      headers: {
        'Content-Type': 'application/json',
      },
    });
    if (!response.ok) {
      throw new Error(`Failed to fetch event: ${response.statusText}`);
    }
    return await response.json();
  } catch (error) {
    console.error("Error fetching event:", error);
    throw new Error("An error occurred while fetching the event. Please try again later.");
  }
}
export async function UpdateEvent(url: string, id: string, data: any) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });
  if (!response.ok)
    throw new Error(response.statusText);
  return await response.json();
}
export async function DeleteEventLogic(url: string, id: string) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
    method: 'DELETE',
  });
  if (!response.ok)
    throw new Error(response.statusText);
  return await response.json();
}
export async function SearchEvents(url: string, filters: any) {
  console.log(filters);
  try {
    const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(filters),
    });

    if (!response.ok) {
      throw new Error(response.statusText);
    }

    return await response.json();
  } catch (error) {
    console.error("Error fetching events:", error);
    throw error;
  }
}
export async function GetEventsForNextWeek(url: string) {
  const response = await fetch(`${BASE_URL}/${url}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });

  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}
export async function ParticipantsOfEvent(url: string, id: string) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
    method: 'GET',
    headers: {
      'Content-Type': 'application/json',
    },
  });
  if (!response.ok) {
    throw new Error(response.statusText);
  }
  return await response.json();
}
export async function AddPariticipantToEvent(url: string, id: string, userId: string) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
    method: 'PUT',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ _id: userId }),

  });
  if (!response.ok) {
    throw new Error(await response.text());
  }
  return await response.json();
}



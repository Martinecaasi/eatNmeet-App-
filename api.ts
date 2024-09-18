const BASE_URL = 'https://eatnmeet.onrender.com/api';

export async function CreateUser(url: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}`, {
                    method: 'POST',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}
export async function LoginUser(url: string, email: string, password: string) {
  const response = await fetch(`${BASE_URL}/${url}`, {
      method: 'POST', // שינוי ל-POST
      headers: {
          'Content-Type': 'application/json',
      },
      body: JSON.stringify({ user_email: email, user_password: password }), // שליחת הנתונים כ-JSON
  });

  if (!response.ok) {
      throw new Error(response.statusText);
  }

  return await response.json();
}


export async function GetUsers(url: string) {
  try {
      const response = await fetch(`${BASE_URL}/${url}`, {
          method: 'GET',
          headers: {
              'Content-Type': 'application/json',
          },
      });

      if (!response.ok) {
          throw new Error(`Failed to fetch users: ${response.statusText}`);
      }

      return await response.json();
  } catch (error) {
      console.error("Error fetching users:", error);
      throw new Error("An error occurred while fetching users. Please try again later.");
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

export async function UpdateUser(url: string,id: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}/${id}`, {
                    method: 'PUT',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function DeleteUserLogic(url: string, id: string) {
          const response = await fetch(`${BASE_URL}/${url}/${id}`, {
                    method: 'DELETE',
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}
export async function DeleteUserPhysic(url: string, id: string) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
            method: 'DELETE',
  });
  if(!response.ok) 
            throw new Error(response.statusText);
  return await response.json();
}

export async function CreateEvent(url: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}`, {
                    method: 'POST',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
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

      return await response.json();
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
export async function UpdateEvent(url: string,id: string, data: any) {
          const response = await fetch(`${BASE_URL}/${url}/${id}`, {
                    method: 'PUT',
                    headers: {
                              'Content-Type': 'application/json',
                    },
                    body: JSON.stringify(data),
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}

export async function DeleteEventLogic(url: string, id: string) {
          const response = await fetch(`${BASE_URL}/${url}/${id}`, {
                    method: 'DELETE',
          });
          if(!response.ok) 
                    throw new Error(response.statusText);
          return await response.json();
}
export async function DeleteEventPhysic(url: string, id: string) {
  const response = await fetch(`${BASE_URL}/${url}/${id}`, {
            method: 'DELETE',
  });
  if(!response.ok) 
            throw new Error(response.statusText);
  return await response.json();
}
export async function SearchEvents(url: string, filters: any) {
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

  export async function GetEventsForNextWeek(url:string) {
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
  
  

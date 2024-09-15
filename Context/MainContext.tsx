import React, { createContext, useState, useEffect } from 'react';
import { Event, Address } from '../Types/Event';
import { user } from '../Types/User';
import { Post, Get ,CreateUser, GetUsers, UpdateUser, DeleteUser ,CreateEvent ,GetEvents ,UpdateEvent ,DeleteEvent, SearchEvents } from '../api';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [error, setError] = useState<string | null>(null);

  function validateAddress(address: Address): { valid: boolean, errors: string[] } {
    const errors: string[] = [];
  
    if (!address.city || typeof address.city !== 'string') {
      errors.push("City is required and must be a string.");
    }
  
    if (!address.street_Name || typeof address.street_Name !== 'string') {
      errors.push("Street name is required and must be a string.");
    }
  
    if (typeof address.street_Num !== 'number' || address.street_Num < 0) {
      errors.push("Street number must be a non-negative number.");
    }
  
    if (typeof address.appartment_Num !== 'number' || address.appartment_Num < 0) {
      errors.push("Apartment number must be a non-negative number.");
    }
  
    if (typeof address.appartment_Floor !== 'number' || address.appartment_Floor < 0) {
      errors.push("Apartment floor must be a non-negative number.");
    }
  
    return { valid: errors.length === 0, errors };
  }
  
  function validateEvent(event: Event): { valid: boolean, errors: string[] } {
    const errors: string[] = [];
    if (!event.event_hostLName || typeof event.event_hostLName !== 'string') {
      errors.push("Invalid or missing host last name.");
    }
    if (!event.event_hostFName || typeof event.event_hostFName !== 'string') {
      errors.push("Invalid or missing host first name.");
    }
    if (!(event.event_date instanceof Date) || isNaN(event.event_date.getTime())) {
      errors.push("Invalid or missing event date.");
    }
    if (!event.event_time || typeof event.event_time !== 'string') {
      errors.push("Invalid or missing event time.");
    }
    if (!event.event_foodType || typeof event.event_foodType !== 'string') {
      errors.push("Invalid or missing food type.");
    }

    const addressValidation = validateAddress(event.event_location);
    if (!addressValidation.valid) {
      errors.push(...addressValidation.errors);
    }

    if (typeof event.event_price !== 'number' || event.event_price < 0) {
      errors.push("Invalid or missing event price.");
    }
    if (event.event_warning && typeof event.event_warning !== 'string') {
      errors.push("Invalid event warning.");
    }

    return { valid: errors.length === 0, errors };
  }

  function validateUser(user: user): { valid: boolean, errors: string[] } {
    const errors: string[] = [];
  
    if (!user.user_lstName || typeof user.user_lstName !== 'string') {
      errors.push("Last name is required and must be a string.");
    }
  
    if (!user.user_firstName || typeof user.user_firstName !== 'string') {
      errors.push("First name is required and must be a string.");
    }
  
    if (!user.user_email || !/\S+@\S+\.\S+/.test(user.user_email)) {
      errors.push("A valid email is required.");
    }
  
    if (!user.user_password || user.user_password.length < 6) {
      errors.push("Password must be at least 6 characters long.");
    }
  
    if (!user.user_phoneNumber || !/^\d+$/.test(user.user_phoneNumber)) {
      errors.push("A valid phone number is required.");
    }
  
    if (!(user.user_birthdate instanceof Date) || isNaN(user.user_birthdate.getTime())) {
      errors.push("A valid birthdate is required.");
    }
  
    if (!validateAddress(user.user_address).valid) {
      errors.push("Address is invalid.");
    }
  
    if (typeof user.user_kosher !== 'boolean') {
      errors.push("Kosher must be true or false.");
    }
  
    return { valid: errors.length === 0, errors };
  }
  

  async function registerUser(user: user) {
    const validation = validateUser(user);
  
    if (!validation.valid) {
      setError(validation.errors.join(", "));
      return; // עצירת הפעולה אם הולידציה נכשלה
    }
  
    try {
      const res = await Post("users/register", user); // קריאה לשרת
      setUsers([...users, res]); // עדכון רשימת המשתמשים עם המשתמש החדש
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to register user");
    }
  }
  
  async function fetchUsers() {
    try {
      const res = await GetUsers('users');
      setUsers(res);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch users");
    }
  }
  async function createEvent(event: Event) {
    try {
      const validation = validateEvent(event);
      if (!validation.valid) {
        setError(validation.errors.join(", "));
        return;
      }
      const res = await CreateEvent('events', event);
      setEvents([...events, res]);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to create event");
    }
  }

  async function fetchEventsWithFilter(filters: any) {
    try {
      const res = await SearchEvents('events/filter', filters); // קריאה לשרת עם הפילטרים
      if (res && res.data) {
        setEvents(res.data); // עדכון רשימת האירועים
      }
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch events with filters");
    }
  }
  
  async function fetchEvents() {
    try {
      const res = await GetEvents('events');
      setEvents(res);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch events");
    }
  }
  async function getEvents(searchParams: any) {
    try {
      let res = await Post("events", searchParams);
      if (res && res.data) {
        setEvents(res.data);
      }
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to fetch events");
    }
  }
 
  async function updateEvent(event: Event) {
    try {
      const res = await UpdateEvent(`events/${event._id}`, event);
      const updatedEvents = events.map((e) => (e._id === event._id ? res : e));
      setEvents(updatedEvents);
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to update event");
    }
  }
  async function deleteEvent(id: string) {
    try {
      await DeleteEvent(`events/${id}`);
      setEvents(events.filter((event) => event._id !== id));
      setError(null);
    } catch (error) {
      console.log(error);
      setError("Failed to delete event");
    }
  }

  // async function getEvents(searchParams: any) {
  //   try {
  //     // Get all events
  //     // POST /events
  //     // Returns: array of event objects
  //     // Params: searchParams (optional)
  //     let res = await Post("events", searchParams);
  //     setEvents(events);
  //   } catch (error) {
  //     console.log(error);
  //   }
  // }
  // async function fetchUsers() {
  //   try {
  //     const res = await GetUsers('users');
  //     setUsers(res);
  //     setError(null);
  //   } catch (error) {
  //     console.log(error);
  //     setError("Failed to fetch users");
  //   }
  // }

  // Example usage:
  // useEffect(() => {
  //   const newEvent: Event = {
  //     event_hostLName: "Smith",
  //     event_hostFName: "John",
  //     event_date: new Date(),
  //     event_time: "6:00 PM",
  //     event_kosher: true,
  //     event_foodType: "Italian",
  //     event_location: {
  //       city: 'New York',
  //       street_Name: 'Main St',
  //       street_Num: 123,
  //       appartment_Num: 5,
  //       appartment_Floor: 2
  //     },
  //     event_price: 20,
  //     event_warning: "Contains nuts",
  //   };

  //   const validation = validateEvent(newEvent);

  //   if (validation.valid) {
  //     console.log("Event is valid");
  //     setEvents([newEvent]);
  //   } else {
  //     console.log("Event is invalid:", validation.errors);
  //   }
  // }, []);



  return (
    <MainContext.Provider value={{ users, events, registerUser, fetchUsers, createEvent, fetchEvents, updateEvent, deleteEvent, error }}>
      {children}
    </MainContext.Provider>
  );
}

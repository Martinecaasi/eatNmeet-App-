import React, { createContext, useState, useEffect } from 'react';
import { Event, Address } from '../Types/Event';
import { user } from '../Types/User';
import { Get, Post } from '../api';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);

  function validateAddress(address: Address): { valid: boolean, errors: string[] } {
    const errors: string[] = [];

    if (!address.city || typeof address.city !== 'string') {
      errors.push("Invalid or missing city.");
    }
    if (!address.street_Name || typeof address.street_Name !== 'string') {
      errors.push("Invalid or missing street name.");
    }
    if (typeof address.street_Num !== 'number' || address.street_Num < 0) {
      errors.push("Invalid or missing street number.");
    }
    if (typeof address.appartment_Num !== 'number' || address.appartment_Num < 0) {
      errors.push("Invalid or missing apartment number.");
    }
    if (typeof address.appartment_Floor !== 'number' || address.appartment_Floor < 0) {
      errors.push("Invalid or missing apartment floor.");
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

  async function registerUser(user: user) {
    try {
      // Register a new user
      // POST /users/register
      // Body: user object
      // Returns: newly created user object
      let res = await Post("users/register", user);
      console.log(res)
    } catch (error) {
      console.log(error);
    }
  }

  async function getEvents(searchParams: any) {
    try {
      // Get all events
      // POST /events
      // Returns: array of event objects
      // Params: searchParams (optional)
      let res = await Post("events", searchParams);
      setEvents(events);
    } catch (error) {
      console.log(error);
    }
  }

  // Example usage:
  useEffect(() => {
    const newEvent: Event = {
      event_hostLName: "Smith",
      event_hostFName: "John",
      event_date: new Date(),
      event_time: "6:00 PM",
      event_kosher: true,
      event_foodType: "Italian",
      event_location: {
        city: 'New York',
        street_Name: 'Main St',
        street_Num: 123,
        appartment_Num: 5,
        appartment_Floor: 2
      },
      event_price: 20,
      event_warning: "Contains nuts",
    };

    const validation = validateEvent(newEvent);

    if (validation.valid) {
      console.log("Event is valid");
      setEvents([newEvent]);
    } else {
      console.log("Event is invalid:", validation.errors);
    }
  }, []);



  return (
    <MainContext.Provider value={{ events, setEvents, validateEvent, registerUser }}>
      {children}
    </MainContext.Provider>
  );
}

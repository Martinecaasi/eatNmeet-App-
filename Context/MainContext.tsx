import React, { createContext, useState, useEffect } from 'react';
import { Event, Address } from '../Types/Event';
import { user } from '../Types/User';
import { GetUser, CreateUser, UpdateUser, CreateEvent, GetEvents, UpdateEvent, SearchEvents, GetEvent, DeleteEventLogic,LoginUser, GetUsersEvents, GetEventsForNextWeek, RemoveParticipantFromEvent, AddPariticipantToEvent } from '../api';
import { useNavigation } from '@react-navigation/native';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [events, setEvents] = useState<Event[]>([]);
  const [currentUser, setCurrentUser] = useState<user | null>(null);

  const userRegister = async (newUser: user) => {
    try {
      const isValidId = (user_id: string) => user_id.length > 0 && user_id.length <= 9;
      const isValidEmail = (user_email: string) =>
        /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(user_email);
      const isValidFirstname = (user_firstName: string) =>
        user_firstName.length > 0 && user_firstName.length <= 20;

      const isValidLastname = (user_lastName: string) =>
        user_lastName.length > 0 && user_lastName.length <= 20;
      const isValidPassword = (user_password: string) =>
        user_password.length > 0 && user_password.length <= 12;
      const isValidBirthdate = (user_birthdate: Date) =>
        user_birthdate instanceof Date && !isNaN(user_birthdate.getTime());

      const isValidImage = (user_image: string) => user_image.length > 0;
      const isValidPhoneNumber = (user_phoneNumber: string) =>
        user_phoneNumber.length > 0 && user_phoneNumber.length <= 10;
      const isValidAddress = (user_address: Address) => typeof user_address === 'object';

      if (
        isValidId(newUser.user_id) &&
         isValidEmail(newUser.user_email) &&
         isValidFirstname(newUser.user_firstName) &&
         isValidLastname(newUser.user_lastName) &&
         isValidPassword(newUser.user_password) &&
         isValidBirthdate(newUser.user_birthdate) &&
         isValidImage(newUser.user_image) &&
         isValidPhoneNumber(newUser.user_phoneNumber) &&
         isValidAddress(newUser.user_address) 
        ) {
        console.log(newUser,"newUser")  
        const response = await CreateUser('Users/Register', newUser);
         console.log('User registered successfully:', response);
         alert('User registered successfully!');
         return response.user;
      } else {
        console.log('Validation failed',newUser);
        alert('Validation failed, please check your input. Error registering user.');
        return null;
      }
    } catch (error) {
      console.error('Error registering user:', error);
      alert('Validation failed, please check your input. Error registering user.');
      return null;
    }
  };
  const EventMaker = async (newEvent: Event) => {
    console.log('EventMaker from context:', newEvent);
    console.log(currentUser?.user_lastName)
    const isValidHostName = (name: string | undefined) =>
      typeof name === 'string' && name.length > 0 && name.length <= 20;
    
    const isValidDate = (event_date: Date | undefined) =>
      event_date instanceof Date && !isNaN(event_date.getTime());
    
    const isValidTime = (event_time: string | undefined) =>
      typeof event_time === 'string' && event_time.length > 0;
    
    const isValidFoodType = (foodType: string | undefined) =>
      typeof foodType === 'string' && foodType.length > 0;
    
    const isValidPrice = (event_price: string | number | undefined) =>
      typeof event_price === 'number' && event_price >= 0;
    
    const isValidLocation = (event_location: Address | undefined) =>
      event_location &&
      typeof event_location.city === 'string' &&
      event_location.city.length > 0 &&
      typeof event_location.street_Name === 'string' &&
      event_location.street_Name.length > 0 &&
      typeof event_location.street_Num === 'number' &&
      typeof event_location.appartment_Num === 'number' &&
      typeof event_location.appartment_Floor === 'number';

      console.log('newEvent:', newEvent);
      console.log('event_location:', newEvent.event_location);
      console.log('event_hostFName:', newEvent.event_hostFName);
      console.log('event_date:', newEvent.event_date);

      if (!newEvent) {
        console.error('newEvent is undefined');
        return { success: false, error: 'newEvent is undefined' };
      }
      
      if (!newEvent.event_location) {
        console.error('event_location is undefined');
        return { success: false, error: 'event_location is undefined' };
      }
    
      if (
        isValidHostName(newEvent.event_hostFName) &&
        isValidHostName(newEvent.event_hostLName) &&
        isValidDate(newEvent.event_date) &&
        isValidTime(newEvent.event_time) &&
        isValidFoodType(newEvent.event_foodType) &&
        isValidPrice(newEvent.event_price) &&
        isValidLocation(newEvent.event_location)
      ) {
        try {
          const response = await CreateEvent('Events/AddEvent', newEvent);
          console.log('Event submitted successfully:', response);
          setEvents([...events, { ...newEvent, _id: response.insertedId }]);
          return { success: true, response };
        } catch (error) {
          console.error('Error submitting event:', error);
          return { success: false, error: 'API request failed' };
        }
      } else {
        console.log('Validation failed');
        return { success: false, error: 'Validation failed' };
      }
      
    };
      
   async function logout() {
    let user =null;
    setCurrentUser(user);
    console.log('User logged out');
    alert('User logged out');
  }
  async function registeredEvents() {
    let userId=currentUser?._id;
    if (userId) {
      try {
        let res = await GetUsersEvents('Events/RegisteredEvents', userId);
        return res || [];
      } catch (error) {
        console.log(error);
      }
    }
  }
  async function login(email: string, password: string) {
    try {
      const response = await LoginUser('Users/Login', email, password);
      console.log(response.user);
      if (response && response.user) {
        setCurrentUser(response.user);
        return response;
      } else {
        throw new Error('Invalid login response');
      }
    } catch (error) {
      alert('Failed to login. Please check your credentials.');
      return null;
    }
  }
  async function fetchEvents() {
    try {
      const res = await GetEvents('Events/GetAllEvents');
      return res || [];  
    } catch (error) {
      console.error('Failed to fetch events:', error);
      return [];
    }
  }
  async function FetchUserById(id: string) {
    try {
      const res = await GetUser('Users/', id);
      return res.user;
    } catch (error) {
      console.error(error);
    }
  }
  async function FetchEventById(id: string) {
    try {
      const res = await GetEvent('Events/find', id);
      console.log(res);
      return res.event ;
    } catch (error) {
      console.error(error);
    }
  }
  async function EditUser(id: string, data: any) {
    try {
      const res = await UpdateUser('Users/Edit', id, data);
      setCurrentUser(res.user);
      return res;
    } catch (error) {
      console.error(error);
    }
  }
  async function EditEvent(id: string, data: any) {
    try {
      const res = await UpdateEvent('Events/EditEvent', id, data);
      setEvents(res);
    } catch (error) {
      console.error(error);
    }
  }
  async function RemoveUserFromEvent(eventId: string, userId: string) { //
    try{
      const res = await   RemoveParticipantFromEvent('Events/RemoveParticipant', eventId,userId);
      console.log(res);
      return res;
    } catch (error) {
      console.error(error);
    }
  }
  async function GetParticipantsOfEvent( id: string) {
    try{
      const res = await GetUsersEvents('Events/EventsParticipants', id);
     return res;
    } catch (error) {
      console.error(error); //?
    }
  }
  async function AddParticipantToEventId(id: string, userId: any) { 
    try{
      const res = await AddPariticipantToEvent('Events/AddParticipantToEvent', id,userId);
      console.log(res);
      return res;
    } catch (error) {
      console.error(error);
  }
}
  async function SearchFilteredEvents(filters: any) {
    try {
      const res = await SearchEvents('Events/SearchEvent', filters);
      return res || [];
    } catch (error) {
      console.error(error);
    }
  }
  async function DeleteEventLogicById(id: string) {
    try {
      const res = await DeleteEventLogic('/Events/Logic/delete', id);
      setEvents(res);
    } catch (error) {
      console.error(error);
    }
  }
  async function FetchNextWeekEvents() {
    try {
      const res = await GetEventsForNextWeek('Events/NextWeekEvents');
      return res.events;
    } catch (error) {
      console.error(error);
    }
  }
  return (
    <MainContext.Provider value={{ EditEvent,AddParticipantToEventId,GetParticipantsOfEvent,RemoveUserFromEvent,registeredEvents,logout,login, EventMaker, EditUser, DeleteEventLogicById, FetchEventById, SearchFilteredEvents, FetchUserById, FetchNextWeekEvents, fetchEvents, userRegister,currentUser, events, setEvents, setCurrentUser }}>
      {children}
    </MainContext.Provider>
  );
}

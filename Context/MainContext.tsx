import React, { createContext, useState, useEffect } from 'react';
import { Event, Address } from '../Types/Event';
import { user } from '../Types/User';
import { GetUser, CreateUser, GetUsers, UpdateUser, CreateEvent , GetEvents , UpdateEvent , SearchEvents, GetEvent, DeleteEventLogic, DeleteUserLogic, DeleteEventPhysic, DeleteUserPhysic, LoginUser } from '../api';

export const MainContext = createContext({});

export default function MainContextProvider({ children }: any) {
  const [users, setUsers] = useState<user[]>([]);
  const [events, setEvents] = useState<Event[]>([]);
  const [currentUser, setCurrentUser] = useState<user | null>(null);

  function generateRandomCustomerNum() {
    return Math.floor(100000 + Math.random() * 900000); 
  }

  const userRegister = async (newUser: user)=>{
    try {
      const existingUsers : user[] = await GetUsers('getAll');
      if (existingUsers.some(user => user.user_email === newUser.user_email)) {
        console.error('User with this email already exists.');
        return null;
      }
      newUser.costumerNum = generateUniqueCustomerNum();
    function isCustomerNumUnique(costumerNum: number) {
      return !existingUsers.some(user => user.costumerNum === costumerNum);
    }
  
    function generateUniqueCustomerNum() {
      let costumerNum = generateRandomCustomerNum();

      while (!isCustomerNumUnique(costumerNum)) {
        costumerNum = generateRandomCustomerNum();
      }
      return costumerNum;
    }
  
    newUser.user_address.street_Num = Number(newUser.user_address.street_Num);
    newUser.user_address.appartment_Num = Number(newUser.user_address.appartment_Num);
    newUser.user_address.appartment_Floor = Number(newUser.user_address.appartment_Floor);
  
    const isValidId = (user_id: number) => user_id > 0 && user_id <= 9;
    const isValidEmail = (user_email: string) =>
      /^[\w-]+(\.[\w-]+)*@([\w-]+\.)+[a-zA-Z]{2,7}$/.test(user_email);
    const isValidFirstname = (user_firstName: string) =>
      user_firstName.length > 0 && user_firstName.length <= 20;
    const isValidLastname = (user_lastName: string) =>
      user_lastName.length > 0 && user_lastName.length <= 20;
    const isValidPassword = (user_password: string) =>
      user_password.length > 0 && user_password.length <= 12;
    const isValidBirthdate = (user_birthdate: Date) =>
      user_birthdate instanceof Date;
    const isValidImage = (user_image: string) => user_image.length > 0;
    const isValidPhoneNumber = (user_phoneNumber: string) =>
      user_phoneNumber.length > 0 && user_phoneNumber.length <= 10;
    const isValidKosher = (user_kosher: boolean) => typeof user_kosher === 'boolean';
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
      isValidKosher(newUser.user_kosher) &&
      isValidAddress(newUser.user_address)
    ) {
      const response = await CreateUser('Register', newUser);
      setCurrentUser({...newUser ,_id:response.insertedId});
      console.log('User registered successfully:', response);
      return response;
    } else {
      console.log('Validation failed');
      return null;
    }
  } catch (error) {
    console.error('Error registering user:', error);
    return null;
  }
};
  

   const EventMaker = async (newEvent: Event) => {
    const isValidHostName = (name: string) => name.length > 0 && name.length <= 20;
    const isValidDate = (event_date: Date) => event_date instanceof Date && !isNaN(event_date.getTime());
    const isValidTime = (event_time: string) => event_time.length > 0;
    const isValidFoodType = (foodType: string) => foodType.length > 0;
    const isValidPrice = (event_price: string | number) =>
      typeof event_price === 'number' && event_price >= 0;

    const isValidLocation = (event_location: Address) =>
      typeof event_location === 'object' &&
      event_location.city.length > 0 &&
      event_location.street_Name.length > 0 &&
      ( typeof event_location.street_Num === 'number') &&
      ( typeof event_location.appartment_Num === 'number') &&
      ( typeof event_location.appartment_Floor === 'number');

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
        const response = await CreateEvent('AddEvent', newEvent);
        setEvents([...events,{...newEvent, _id:response.insertedId}]);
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

  async function login(email: string, password: string) {
    try {
        const response = await LoginUser('Login', email, password);

        if (response && response.user) { 
            console.log('User logged in successfully:', response.user);
            return response;
        } else {
            throw new Error('Invalid login response');
        }
    } catch (error) {
        console.error('Error logging in:', error);
        alert('Failed to login. Please check your credentials.');
        return null; 
    }
}

  
  async function fetchEvents() {
    try {
      let res = await GetEvents('GetAllEvents');
      setEvents(res);
    } catch (error) {
      console.log(  error);
    }
  }
  async function fetchUsers() {
    try {
      const res = await GetUsers('getAll');
      if (res && Array.isArray(res)) { 
        setUsers(res);
      } else {
        console.log('Unexpected response:', res);
      }
    } catch (error) {
      console.error('Error fetching users:', error); 
      alert('There was a problem fetching users.');
    }
  }
  //users,events url
  async function FetchUserById(id:string) {
    try {
      const res = await GetUser('Users/NextWeekEvents',id);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }

  async function FetchEventById(id:string) {
    try {
      const res = await GetEvent('NextWeekEvents',id);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function EditUser(id:string, data:any) {
    try {
      const res = await UpdateUser('Edit',id,data);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function EditEvent(id:string, data:any) {
    try {
      const res = await UpdateEvent('EditEvent',id,data);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function SearchFilteredEvents(filters:any) {
    try {
      const res = await SearchEvents('NextWeekEvents',filters);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  
  async function DeleteUserLogicById(id: string) {
    try {
      const res = await DeleteUserLogic('/Logic/delete/', id);
      if (res) { // בדוק אם התגובה תקינה
        const updatedUsers = users.filter(user => user._id !== id); // מסנן את המשתמש שנמחק
        setUsers(updatedUsers);
      }
    } catch (error) {
      console.log(error);
    }
  }
  
  async function DeleteEventLogicById(id:string) {
    try {
      const res = await DeleteEventLogic('/Logic/delete/',id);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function DeleteUserPhysicById(id:string) {
    let id_string = id.toString();
    try {
      const res = await DeleteUserPhysic('/Physic/delete/',id);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function DeleteEventPhysicById(id:string) {
    let id_string = id.toString();
    try {
      const res = await DeleteEventPhysic('/Physic/delete/',id);
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }
  async function FetchNextWeekEvents() {
    try {
      const res = await GetUsers('NextWeekEvents');
      setUsers(res);
    } catch (error) {
      console.log(error);
    }
  }

  return (
    <MainContext.Provider value={{DeleteUserLogicById,EditUser,DeleteEventPhysicById,DeleteEventLogicById,EditEvent,FetchEventById,SearchFilteredEvents,FetchUserById, FetchNextWeekEvents,fetchEvents , fetchUsers ,userRegister , users , events }}>
      {children}
    </MainContext.Provider>
  );
}

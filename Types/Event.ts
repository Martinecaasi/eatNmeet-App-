export type Event={
          event_hostLName:string,
          event_hostFName:string,
          event_date:Date,
          event_time:string,
          event_kosher:boolean,
          event_foodType:FoodType,
          event_location:string,
          event_price:number,
          event_warning:string
}

export type FoodType={
          Italian:string,
          American:string,
          Thai:string,
          Japanese:string,
          Israeli:string
}
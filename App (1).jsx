import React from 'react';
import { useState } from 'react';
import Button from "./components/Button";
import SubscriptionCard from "./components/SubscriptionCard";
import Congrats from "./components/Congrats";
import Fail from "./components/Fail";

function App() {
  return (
    // <Button></Button>
    // <Button/> or Button()
   <div className="card" >
      <SubscriptionCard z="Unlimited access to all Artist tools" />
      <Congrats text= "You are now subscribed to" a = " Artist Pro " 
      b = "Enjoy ad-free listening, advanced analytics and more!"/>
      <Fail para = "Oops! We couldn't process your subscription. Please check your details and try again"/>
      <ul>
        <li>
          Unlimited uploads
        </li>
        <li>
          Boost tracks and get more than 100+ listeners
        </li>
        <li>
          Pin your favourite tracks
        </li>
      </ul>
      <Button text="Subscribe Now" />
    </div>

  )
}

export default App

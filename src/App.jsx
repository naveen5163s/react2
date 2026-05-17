import React from 'react'

import User from './User';


const user1 = {
  Name: "Naveen",
  Age: 22,
  City: "chennai"
};

const user2 = {
  Name: "karthick",
  Age: 27,
  City: "coimbatore"
}

const user3 = {
  Name: "karthick",
  Age: 29,
  City: "coimbatore"
}

const user4 = {
  Name: "Akash",
  Age: 24,
  City: "Madurai"
}

const user5 = {
  Name: "Raja",
  Age: 26,
  City: "Thiruvallur"
}


export default function App() {
  return (
    <div className='container'>
      <User
        Name={user1.Name}
        Age={user1.Age}
        City={user1.City}
       />

      <User
        Name={user2.Name}
        Age={user2.Age}
        City={user2.City}
       />

       <User
        Name={user3.Name}
        Age={user3.Age}
        City={user3.City}
       />

      <User
        Name={user4.Name}
        Age={user4.Age}
        City={user4.City}
      />

      <User
        Name={user5.Name}
        Age={user5.Age}
        City={user5.City}
      />

    </div>
  )
}

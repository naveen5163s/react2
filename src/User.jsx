import React from 'react'

export default function User(props) {
  return (
    <div className='card'>
        <h2>Name:{props.Name}</h2>
        <p> Age: {props.Age}</p>
        <p>City: {props.City}</p>
    </div>
  )
}

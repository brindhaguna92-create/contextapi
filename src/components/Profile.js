import React from 'react'
import { useContext } from 'react'
import { LoginContext } from '../contexts/LoginContext'
function Profile() {
    const { name }=useContext(LoginContext)
  return (
    <div>
      <h1>This is Profile Page</h1>
      <h2>Welcome!{name}</h2>
    </div>
  )
}

export default Profile

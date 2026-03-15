import React, { useContext } from 'react'
import UserContext from '../context/UserContext'

function Profile() {
    const {user} = useContext(UserContext)
    
    if(!user) return <div className='text-white text-center text-2xl'>User not found !!!</div>

    return <div className='text-white text-center text-2xl'>... Welcome {user.username} ...</div>
}

export default Profile
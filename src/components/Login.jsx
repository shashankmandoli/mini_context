import React, { useContext, useState } from 'react'
import UserContext from '../context/UserContext'

function Login() {
    const [username, setUsername] = useState('')
    const [password, setPassword] = useState('')

    const {setUser} = useContext(UserContext)

    const handleSubmit = (e) => {
        e.preventDefault()
        setUser({username, password})
    }

  return (
    <div className='bg-gray-700 rounded-md w-125 h-50'>
        <h2 className='text-white text-4xl text-center mb-5'>Login</h2>
        <div className='flex flex-col items-center gap-4'>
            <div>
                <label htmlFor="username">Username: </label>
                <input 
                className='bg-white w-'
                type="text" 
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder='username'
                id='username'/>
            </div>

            <div>
                <label htmlFor="password">Password: </label>
                <input 
                className='bg-white w-'
                type="text" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder='password'
                id='password'/>
            </div>

            <button
            className='bg-[rgb(46,46,46)] p-2 rounded-2xl text-white outline-1 px-3' 
            onClick={handleSubmit}>
                Submit
            </button>
        </div>

    </div>
  )
}

export default Login
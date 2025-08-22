import { useNavigate } from 'react-router-dom'
import {useState} from 'react'
import React from 'react'
import PasswordInput from './PasswordInput'; 

const LoginCard = () => {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    return (
        <div className='w-[400px] h-fit flex flex-col gap-3 border-[1px] border-gray-400 rounded-lg p-5 shadow-lg shadow-purple-400'>
            <h1 className='text-2xl text-center font-bold hover: cursor-default'>Login</h1>

            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className='border-[1px] hover:shadow-md hover:shadow-purple-300 rounded-[5px] border-purple-400 p-1 transition-transform duration-200 hover:scale-105' type="email" />

            <div>
                <PasswordInput password={password} setPassword={setPassword} />
            </div>

            <a className='text-purple-400' href="/login">Forgot Password</a>

            <button
                onClick={() => {
                    console.log({ email, password });
                }}
                className='bg-purple-400 p-1 px-3 rounded-[5px] hover:cursor-pointer transition-transform duration-200 hover:scale-105'
            >
                Submit
            </button>

            <button
                onClick={() => navigate('/register')}
                className='bg-purple-200 text-purple-800 hover: cursor-pointer p-1 px-3 rounded-[5px] text-center mt-2 hover:bg-purple-300 transition: transition-transform duration-200 hover:scale-105'>
                Don't have account - Register
            </button>
        </div>
    );
}

export default LoginCard;

import { useState } from 'react';
import PasswordInput from './PasswordInput';
import { useNavigate } from 'react-router-dom';

const RegisterCard = () => {
    const [name, setName] = useState('');
    const [surname, setSurname] = useState('');
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');

    const navigate = useNavigate();

    return (
        <div className='w-[400px] h-fit flex flex-col gap-3 border-[1px] border-gray-400 rounded-lg p-5 shadow-lg shadow-purple-400'>
            <h1 className='text-2xl text-center font-bold hover: cursor-default'>Register</h1>

            <div className='flex gap-3'>
                <input value={name} onChange={(e) => setName(e.target.value)} placeholder='Name' className='w-[50%] border-[1px] rounded-[5px] hover:shadow-md hover:shadow-purple-300 transition-transform duration-200 hover:scale-105 border-purple-400 p-1' type="text"/>
                <input value={surname} onChange={(e) => setSurname(e.target.value)} placeholder='Surname' className='w-[50%] border-[1px] rounded-[5px] hover:shadow-md hover:shadow-purple-300 transition-transform duration-200 hover:scale-105 border-purple-400 p-1' type="text"/>
            </div>

            <input value={email} onChange={(e) => setEmail(e.target.value)} placeholder='Email' className='border-[1px] rounded-[5px] hover:shadow-md hover:shadow-purple-300 transition-transform duration-200 hover:scale-105 border-purple-400 p-1' type="email"/>

            <PasswordInput password={password} setPassword={setPassword} />

            <button
                onClick={() => {
                    console.log({ name, surname, email, password });
                }}
                className='bg-purple-400 p-1 px-3 rounded-[5px] hover:cursor-pointer transition-transform duration-200 hover:scale-105'>
                Submit
            </button>

            <button
                onClick={() => navigate('/')}
                className='bg-purple-200 text-purple-800 hover:cursor-pointer p-1 px-3 rounded-[5px] text-center mt-2 hover:bg-purple-300 transition: transition-transform duration-200 hover:scale-105'>
                Have account - Login
            </button>
        </div>
    );
};

export default RegisterCard;

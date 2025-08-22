import { useState } from 'react'
import { Scan, ScanEye } from 'lucide-react';


const PasswordInput = ({password, setPassword}) => {
    const [passwordVisible, setPasswordVisible] = useState(true);
    
    return (
        <div className='relative border-[1px] rounded-[5px] transition-transform duration-200 hover:scale-105 border-purple-400'>
            <input value={password} onChange={(e) => {
                setPassword(e.target.value);
            }} placeholder='Password' className='w-full h-full p-1 hover:shadow-md hover:shadow-purple-300' type={passwordVisible ? "text" : "password"} name="" id="" />

            <button className='absolute right-1 top-1 hover: cursor-pointer' onClick={() => {
                setPasswordVisible(prevstate => !prevstate);
            }}>{passwordVisible ? <Scan /> : <ScanEye />}</button>
        </div>
    )
}

export default PasswordInput
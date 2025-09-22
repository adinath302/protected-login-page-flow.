import React, { useState } from 'react'
import { useEffect } from 'react';
import { set, useForm } from 'react-hook-form';
import Login from '../login/Login';

const Login_page = () => {
    const { register, handleSubmit, reset, formState: { errors } } = useForm();
    const [login, setLogin] = useState(false);
    const [LoginData, setLoginData] = useState(null);

    useEffect(() => {
        const LoginStatus = localStorage.getItem('login');
        if (LoginStatus === 'true') {
            setLogin(true);
            const storedLoginData = JSON.parse(localStorage.getItem('LoginData'));
            setLoginData(storedLoginData);
        }
    }, []);

    const Onsubmit = (data) => {
        setLogin(true);
        setLoginData(data);  // pass data to a usestate
        localStorage.setItem('LoginData', JSON.stringify(data));
        localStorage.setItem('login', 'true');
    }

    const HandleLogOut = () => {
        setLogin(false);
        setLoginData(null);
        localStorage.removeItem('login');
        localStorage.removeItem('LoginData');
        reset();
    }

    return (
        <div className='relative'>

            {
                login === false ?
                    <div className='flex min-h-screen justify-center items-center'>
                        <form
                            action=""
                            onSubmit={handleSubmit(Onsubmit)}
                            className='flex flex-col gap-3 items-center justify-center bg-blue-50 p-3 rounded-xl' >
                            <input
                                type="text"
                                placeholder='Enter Username'
                                {...register('name', {
                                    required: 'name is required',
                                    minLength: {
                                        value: 1,
                                        message: 'Name must be at least 1 characters long'
                                    }
                                })}
                                className='bg-white rounded-md p-2 outline-none cursor-pointer'
                            />
                            {errors.name && <p>{errors.name.message}</p>}
                            <input
                                type="password"
                                placeholder='Enter password'
                                {...register('password', {
                                    required: 'Password is required',
                                    minLength: {
                                        value: 6,
                                        message: 'Password at least 6 characters long'
                                    }
                                })}
                                className='bg-white rounded-md p-2 outline-none cursor-pointer'
                            />
                            {errors.password && <p>{errors.password.message}</p>}

                            <div className='flex gap-3'>
                                <button
                                    type='submit'
                                    className='cursor-pointer rounded bg-white px-2 p-2'>Login</button>
                            </div>
                        </form>
                    </div>
                    : (
                        <div className='flex items-center justify-center flex-col min-h-screen'>
                            {login === true ? <p className='p-1 bg-blue-400 rounded-md font-semibold text-white text-sm'>Welcome {LoginData.name}</p> : ''}
                            <button
                                onClick={HandleLogOut}
                                className='cursor-pointer bg-blue-50 rounded-md px-2 p-2'>Logout</button>
                        </div>
                    )}
        </div>
    )
}

export default Login_page
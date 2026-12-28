import React, { useState } from 'react'
import Header from './Header'

const Login = () => {
  const [isSignInForm, setIsSignInForm] = useState(true)
  const toggleSignupForm = () => {
    setIsSignInForm(!isSignInForm)
  }
  return (
    <div>
      <Header/>
      <div className="absolute">
        <img src="https://assets.nflxext.com/ffe/siteui/vlv3/3e930738-382a-40ff-ab25-94d9e4955206/web/IN-en-20261221-TRIFECTA-perspective_30475b52-5a55-4a74-a2cd-92316e3ef0dd_large.jpg" alt="Netflix Logo" />
      </div>
      <form className='absolute left-1/2 top-1/2 z-10 flex w-11/12 max-w-md -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center gap-4 rounded-md bg-black/80 p-8'>
      <h1 className='w-full text-left text-3xl font-semibold text-white'>{isSignInForm ? 'Sign In' : 'Sign Up'}</h1>  
        {!isSignInForm && <input type="text" placeholder='Full name' className='w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600' />}
        <input type="email" placeholder='Email' className='w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600' />
        <input type="password" placeholder='Password' className='w-full px-4 py-2 rounded-md bg-gray-700 text-white border border-gray-600 focus:outline-none focus:border-red-600' />
        <button type="submit" className='w-full cursor-pointer px-4 py-2 rounded-md bg-red-600 text-white hover:bg-red-700'>
          {isSignInForm ? 'Sign In' : 'Sign Up'}
        </button>
        <p className='w-full text-left text-sm text-gray-400'>
          {isSignInForm ? 'New to Netflix?' : 'Already a member?'}{' '}
          <button type="button" onClick={toggleSignupForm} className='cursor-pointer font-semibold text-white hover:underline'>
            {isSignInForm ? 'Sign up now' : 'Sign in now'}
          </button>
          .
        </p>
        <p className='w-full text-left text-xs text-gray-400'>
          This page is protected by Google reCAPTCHA to ensure you’re not a bot.{' '}
          <a href="https://www.google.com/recaptcha/about/" target="_blank" rel="noreferrer" className='cursor-pointer text-blue-400 hover:underline'>Learn more</a>.
        </p>
      </form>
    </div>
  )
}

export default Login
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Register() {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();
  const [pendingRedirect, setPendingRedirect] = useState<string | null>(null);

  const onSubmit = async (data: any) => {
    try {
      const res = await api.post('/register', data);
      localStorage.setItem('token', res.data.token);
      if (res.data.pending_approval) {
        // Coach applications need admin approval: tell the user before moving on.
        setPendingRedirect(res.data.redirect_to || '/dashboard');
        return;
      }
      window.location.href = res.data.redirect_to || '/dashboard';
    } catch (e: any) {
      if (e.response?.data?.errors) {
        Object.keys(e.response.data.errors).forEach(key => {
          setError(key, { type: 'manual', message: e.response.data.errors[key][0] });
        });
      } else {
        setError('email', { type: 'manual', message: 'Registration failed' });
      }
    }
  };

  if (pendingRedirect) {
    return (
      <div className="min-h-screen animated-bg flex items-center justify-center p-6">
        <div className="card max-w-md w-full text-center">
          <div className="text-6xl mb-4">📨</div>
          <h1 className="text-3xl font-bold gradient-text mb-4">Application sent</h1>
          <p className="text-gray-300 mb-6">
            An admin must approve your coach account before you can publish courses and sessions.
          </p>
          <button className="btn-primary" onClick={() => { window.location.href = pendingRedirect; }}>
            Continue
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen animated-bg flex items-center justify-center p-6">
      <div className="card max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Join RaveClub</h1>
          <p className="text-gray-300">Start your DJ journey today</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Full Name</label>
            <input 
              className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors" 
              type="text" 
              {...register('name', { required: 'Name is required' })} 
              placeholder="Enter your full name"
            />
            {errors.name && <p className="text-red-400 text-sm mt-1">{String(errors.name.message)}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Email</label>
            <input 
              className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors" 
              type="email" 
              {...register('email', { required: 'Email is required' })} 
              placeholder="Enter your email"
            />
            {errors.email && <p className="text-red-400 text-sm mt-1">{String(errors.email.message)}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Password</label>
            <input 
              className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors" 
              type="password" 
              {...register('password', { required: 'Password is required', minLength: 8 })} 
              placeholder="Create a password (min 8 characters)"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{String(errors.password.message)}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">Confirm Password</label>
            <input 
              className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors" 
              type="password" 
              {...register('password_confirmation', { required: 'Please confirm password' })} 
              placeholder="Confirm your password"
            />
            {errors.password_confirmation && <p className="text-red-400 text-sm mt-1">{String(errors.password_confirmation.message)}</p>}
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">I want to be a:</label>
            <select 
              className="w-full bg-dark-700 border border-dark-600 text-white px-4 py-3 rounded-lg focus:border-accent-main focus:ring-1 focus:ring-accent-main transition-colors" 
              {...register('role', { required: 'Please select a role' })}
            >
              <option value="">Choose your path</option>
              <option value="student">🎧 Student - Learn DJ skills</option>
              <option value="coach">🎵 Coach - Teach others</option>
            </select>
            {errors.role && <p className="text-red-400 text-sm mt-1">{String(errors.role.message)}</p>}
          </div>
          
          <button className="w-full btn-primary py-3 text-lg" type="submit">
            Join RaveClub Academy
          </button>
        </form>
        
        <div className="mt-6 text-center">
          <p className="text-gray-300">
            Already have an account?{' '}
            <Link to="/login" className="text-accent-light hover:text-accent-main transition-colors font-medium">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}

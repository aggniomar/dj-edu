import { useForm } from 'react-hook-form';
import { Link } from 'react-router-dom';
import api from '../services/api';

export default function Login() {
  const { register, handleSubmit, formState: { errors }, setError } = useForm();

  const onSubmit = async (data: any) => {
    try {
      const res = await api.post('/login', data);
      localStorage.setItem('token', res.data.token);
      window.location.href = res.data.redirect_to || '/dashboard';
    } catch (e: any) {
      setError('email', { type: 'manual', message: 'Invalid credentials' });
    }
  };

  return (
    <div className="min-h-screen animated-bg flex items-center justify-center p-6">
      <div className="card max-w-md w-full">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold gradient-text mb-2">Welcome Back</h1>
          <p className="text-gray-300">Sign in to RaveClub Academy</p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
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
              {...register('password', { required: 'Password is required' })} 
              placeholder="Enter your password"
            />
            {errors.password && <p className="text-red-400 text-sm mt-1">{String(errors.password.message)}</p>}
          </div>

          <button className="w-full btn-primary py-3 text-lg" type="submit">
            Sign In
          </button>
        </form>

        <div className="mt-6 text-center">
          <p className="text-gray-300">
            Don't have an account?{' '}
            <Link to="/register" className="text-accent-light hover:text-accent-main transition-colors font-medium">
              Join RaveClub
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}



import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { auth } from '../hook/fireBase'; // Ensure firebase is correctly initialized
import { signInWithEmailAndPassword, createUserWithEmailAndPassword, updateProfile, GoogleAuthProvider, signInWithPopup } from 'firebase/auth';
import toast from 'react-hot-toast';
import { doc, setDoc } from 'firebase/firestore'; // Ensure Firestore is used for saving user data
import { db } from '../hook/fireBase'; // Ensure Firestore DB is correctly initialized

export default function Auth() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [username, setUsername] = useState('');
  const [phone, setPhone] = useState('');
  const [isLogin, setIsLogin] = useState(true); // Toggle between login and signup
  const navigate = useNavigate();

  useEffect(() => {
    // Check if user is already logged in and redirect to event create page
    const unsubscribe = auth.onAuthStateChanged((user) => {
      if (user) {
        // User is logged in, redirect to event create page
        navigate('/events');
      }
    });

    // Clean up the listener when the component unmounts
    return () => unsubscribe();
  }, [navigate]);

  const signInWithGoogle = async () => {
    try {
      const provider = new GoogleAuthProvider();
      const userCredential = await signInWithPopup(auth, provider);
      toast.success('Logged in successfully with Google!');
      navigate('/events'); // Redirect to event create page
    } catch (error) {
      toast.error('Google sign-in failed');
    }
  };

  const handleAuth = async () => {
    try {
      if (isLogin) {
        // Login existing user using email and password
        const userCredential = await signInWithEmailAndPassword(auth, email, password);
        toast.success('Logged in successfully!');
        navigate('/events'); // Redirect to event create page after successful login
      } else {
        // Validate passwords
        if (password !== confirmPassword) {
          toast.error("Passwords don't match");
          return;
        }
        if (!username || !phone) {
          toast.error('Username and phone number are required');
          return;
        }

        // Create new user
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);

        // Update the Firebase user profile with username
        await updateProfile(userCredential.user, {
          displayName: username
        });

        // Store additional user data (phone and username) in Firestore
        const userDocRef = doc(db, 'users', userCredential.user.uid);
        await setDoc(userDocRef, {
          username,
          phone,
          email,
        });

        toast.success('Account created successfully!');
        navigate('/events'); // Redirect to event create page after successful signup
      }
    } catch (error) {
      console.error('Authentication failed', error);
      toast.error(error.message); // This will give specific Firebase error messages
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center">
      <div className="max-w-md w-full space-y-8 p-8 bg-white rounded-lg shadow-lg">
        <div>
          <h2 className="text-center text-3xl font-extrabold text-gray-900">
            {isLogin ? 'Sign in to your account' : 'Create an account'}
          </h2>
        </div>
        <div className="mt-8 space-y-6">
          <button
            onClick={signInWithGoogle}
            className="w-full flex justify-center py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-blue-600 hover:bg-blue-700"
          >
            Sign in with Google
          </button>

          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-gray-300" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-2 bg-white text-gray-500">Or continue with</span>
            </div>
          </div>

          <div>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              className="w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            <input
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Enter password"
              className="mt-4 w-full px-3 py-2 border border-gray-300 rounded-md"
            />
            {!isLogin && (
              <>
                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter username"
                  className="mt-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="Enter phone number"
                  className="mt-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm password"
                  className="mt-4 w-full px-3 py-2 border border-gray-300 rounded-md"
                />
              </>
            )}
            <button
              onClick={handleAuth}
              className="mt-4 w-full py-2 px-4 border border-transparent rounded-md shadow-sm text-sm font-medium text-white bg-indigo-600 hover:bg-indigo-700"
            >
              {isLogin ? 'Login' : 'Sign up'}
            </button>
          </div>

          <div className="text-center mt-4">
            <button
              onClick={() => setIsLogin(!isLogin)}
              className="text-sm text-indigo-600 hover:text-indigo-700"
            >
              {isLogin ? 'Don\'t have an account? Sign up' : 'Already have an account? Login'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

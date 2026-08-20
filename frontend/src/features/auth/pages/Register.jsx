import React, { useState } from 'react';
import backgroundImageUrl from '../../../assets/old_money_palace.png';
import { useAuth } from '../hook/use.auth';
import { useNavigate, Link } from 'react-router-dom';

const Register = () => {
    const {handleRegister}=useAuth();
    const navigate=useNavigate();
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [formData, setFormData] = useState({
    fullname: '',
    email: '',
    phone: '',
    password: '',
    isSeller: false
  });

  const handleChange = (e) => {
    const { id, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [id]: type === 'checkbox' ? checked : value
    }));
  };

  const togglePassword = () => {
    setShowPassword(!showPassword);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrorMsg('');
    try {
      await handleRegister({
        email: formData.email,
        password: formData.password,
        contact: formData.phone,
        fullname: formData.fullname,
        isSeller: formData.isSeller
      });
      setIsSuccess(true);
      setTimeout(() => {
        navigate(formData.isSeller ? '/seller/dashboard' : '/');
      }, 1000);
    } catch (err) {
      console.error('Registration failed:', err);
      const msg = err?.response?.data?.message
        || err?.response?.data?.errors?.[0]?.msg
        || 'Registration failed. Please check your details.';
      setErrorMsg(msg);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen relative flex justify-end selection:bg-primary/30 text-on-surface overflow-hidden bg-black">
      {/* Full Page Background Image */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/40 to-black/80 z-10"></div>
        <img 
          src={backgroundImageUrl} 
          alt="Premium Fashion Background" 
          className="absolute inset-0 w-full h-full object-cover transform hover:scale-105 transition-transform duration-[15s] ease-out"
        />
        {/* Branding Overlay on Image */}
        <div className="absolute top-8 left-8 md:top-12 md:left-12 z-20">
          <h1 className="font-headline-sm text-headline-sm text-primary uppercase tracking-[0.2em] shadow-black drop-shadow-md">SNITCH</h1>
        </div>
        <div className="absolute bottom-12 left-12 z-20 hidden lg:block">
          <h2 className="font-display-lg text-5xl lg:text-7xl text-white mb-4 leading-tight shadow-black drop-shadow-2xl">Defined by <br/><span className="text-primary italic">Style.</span></h2>
        </div>
      </div>

      {/* Form Side - Right Side frosted glass panel */}
      <div className="w-full md:w-[480px] lg:w-[540px] flex flex-col relative z-30 bg-[#0a0a0a]/70 backdrop-blur-2xl min-h-screen border-l border-white/10 shadow-[-20px_0_60px_rgba(0,0,0,0.8)]">
        {/* Mobile Header (Hidden on Desktop) */}
        <header className="md:hidden flex items-center w-full px-margin-mobile py-6 absolute top-0 z-50">
          <button aria-label="Go back" onClick={() => navigate(-1)} className="hover:opacity-80 transition-opacity flex items-center justify-center">
            <span className="material-symbols-outlined text-primary text-headline-sm">arrow_back</span>
          </button>
        </header>

        <main className="flex-grow flex items-center justify-center w-full px-6 md:px-12 py-8 overflow-y-auto">
          <div className="w-full max-w-[400px] flex flex-col">
            
            {/* Branding/Identity */}
            <div className="mb-8 text-left">
              <span className="font-label-caps text-label-caps text-outline tracking-[0.3em] uppercase block mb-3">Private Members Only</span>
              <h2 className="font-display-lg text-3xl md:text-4xl text-white mb-2">Join the House of Snitch.</h2>
              <p className="font-body-md text-on-surface-variant mt-2 text-sm md:text-base">Step into a world of premium drops, clean tailoring, and old-money attitude.</p>
            </div>

            {/* Form Container */}
            <form className="w-full" id="registrationForm" onSubmit={handleSubmit}>
              
              {/* Full Name */}
              <div className="floating-label-group">
                <input 
                  className="input-minimal w-full py-2 font-body-lg text-white" 
                  id="fullname" 
                  placeholder=" " 
                  required 
                  type="text"
                  value={formData.fullname}
                  onChange={handleChange}
                />
                <label className="floating-label font-body-md" htmlFor="fullname">Full Name</label>
              </div>

              {/* Email Address */}
              <div className="floating-label-group">
                <input 
                  className="input-minimal w-full py-2 font-body-lg text-white" 
                  id="email" 
                  placeholder=" " 
                  required 
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                />
                <label className="floating-label font-body-md" htmlFor="email">Email Address</label>
              </div>

              {/* Contact Number */}
              <div className="floating-label-group">
                <input 
                  className="input-minimal w-full py-2 font-body-lg text-white" 
                  id="phone" 
                  placeholder=" " 
                  required 
                  type="tel"
                  value={formData.phone}
                  onChange={handleChange}
                />
                <label className="floating-label font-body-md" htmlFor="phone">Contact Number</label>
              </div>

              {/* Password with Toggle */}
              <div className="floating-label-group">
                <input 
                  className="input-minimal w-full py-2 font-body-lg text-white pr-10" 
                  id="password" 
                  placeholder=" " 
                  required 
                  type={showPassword ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                />
                <label className="floating-label font-body-md" htmlFor="password">Password</label>
                <button 
                  className="absolute right-0 top-2 text-on-surface-variant hover:text-primary transition-colors" 
                  onClick={togglePassword} 
                  type="button"
                >
                  <span className="material-symbols-outlined" id="passwordIcon">
                    {showPassword ? 'visibility_off' : 'visibility'}
                  </span>
                </button>
              </div>

              {/* Seller Checkbox */}
              <div className="flex items-center mb-6 gap-4 cursor-pointer" onClick={() => setFormData(prev => ({ ...prev, isSeller: !prev.isSeller }))}>
                <div
                  className={`h-5 w-5 flex-shrink-0 rounded-sm border flex items-center justify-center transition-all duration-300 ${
                    formData.isSeller
                      ? 'bg-[#D4AF37] border-[#D4AF37]'
                      : 'bg-transparent border-zinc-600 hover:border-zinc-400'
                  }`}
                >
                  {formData.isSeller && (
                    <span className="material-symbols-outlined text-black text-[14px]" style={{ fontVariationSettings: "'wght' 700" }}>check</span>
                  )}
                </div>
                <span className="font-body-md text-zinc-400 hover:text-white transition-colors text-sm select-none">
                  I'm joining as a seller or partner
                </span>
              </div>

              {/* Continue with Google */}
              <div className="mb-6">
                <a
                  href="/api/google"
                  className="group flex w-full items-center justify-center gap-3 rounded-[14px] border border-white/10 bg-white/5 px-4 py-3 text-sm text-white transition hover:border-white/20 hover:bg-white/10"
                >
                  <span className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-white">
                    <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21.35 11.1H12v2.8h5.5c-.25 1.35-1 2.5-2.15 3.25v2.7h3.5c2.05-1.9 3.25-4.6 3.25-7.75 0-.7-.05-1.35-.15-2z" fill="#4285F4"/>
                      <path d="M12 22c2.7 0 4.95-.9 6.6-2.45l-3.5-2.7c-.95.65-2.15 1.05-3.1 1.05-2.4 0-4.45-1.6-5.18-3.75H3.12v2.35C4.74 19.8 8.1 22 12 22z" fill="#34A853"/>
                      <path d="M6.82 13.15A5.98 5.98 0 0 1 6.56 12c0-.4.05-.8.1-1.15V8.5H3.12A9.98 9.98 0 0 0 2 12c0 1.6.4 3.1 1.12 4.4l3.7-3.25z" fill="#FBBC05"/>
                      <path d="M12 7.5c1.45 0 2.75.5 3.75 1.5l2.8-2.8C16.95 4.6 14.7 3.5 12 3.5 8.1 3.5 4.74 5.7 3.12 8.85l3.7 2.35C7.55 9.1 9.6 7.5 12 7.5z" fill="#EA4335"/>
                    </svg>
                  </span>
                  Continue with Google
                </a>
              </div>

              {/* Error Message */}
              {errorMsg && (
                <div className="mb-4 flex items-start gap-3 rounded-sm border border-red-500/30 bg-red-500/10 px-4 py-3">
                  <span className="material-symbols-outlined text-red-400 text-[18px] mt-0.5 flex-shrink-0">error</span>
                  <p className="text-xs text-red-300 leading-5">{errorMsg}</p>
                </div>
              )}

              {/* Action Button */}
              <button 
                className={`btn-shimmer w-full py-4 rounded-sm font-button-text tracking-[0.2em] uppercase transition-all shadow-lg shadow-primary/10
                  ${isSuccess ? 'bg-white text-black' : 'bg-primary-container text-on-primary hover:brightness-110 active:scale-[0.98]'}`}
                type="submit"
                disabled={isSubmitting || isSuccess}
                style={{ opacity: isSubmitting ? 0.7 : 1 }}
              >
                {isSubmitting ? 'PROCESSING...' : isSuccess ? 'WELCOME IN ✓' : 'ENTER THE HOUSE'}
              </button>

              {/* Login Link */}
              <div className="mt-6 text-center">
                <span className="font-label-caps text-label-caps text-on-surface-variant">
                  Already part of the circle?{' '}
                </span>
                <Link to="/login" className="font-label-caps text-label-caps text-primary border-b border-primary/30 pb-0.5 hover:text-white hover:border-white/50 transition-colors duration-300">
                  Sign in
                </Link>


              </div>
            </form>
          </div>
        </main>

        {/* Footer */}
        <footer className="w-full px-6 md:px-12 py-4 flex flex-col xl:flex-row justify-between items-center gap-2 border-t border-white/10 mt-auto text-center xl:text-left">
          <div className="flex gap-6">
            <a className="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Privacy Policy</a>
            <a className="font-label-caps text-[10px] text-on-surface-variant hover:text-primary transition-colors duration-300" href="#">Terms of Service</a>
          </div>
          <div className="font-label-caps text-[10px] text-on-surface-variant">
            © 2026 SNITCH CLOTHING. Private members only.
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Register;

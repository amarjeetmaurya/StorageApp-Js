import React from 'react';
import { Link } from 'react-router-dom';
import { Cloud, Shield, Zap, ChevronRight, HardDrive, Layout, Lock, UploadCloud, FolderLock, Share2, Search, Star, Globe } from 'lucide-react';

const LandingPage = () => {
  return (
    <div className="min-h-screen bg-[#0A0A0B] text-slate-200 font-sans selection:bg-indigo-500/30 selection:text-indigo-200 overflow-x-hidden">
      {/* Background Gradients */}
      <div className="fixed inset-0 z-0 pointer-events-none">
        <div className="absolute top-[-20%] left-[-10%] w-[50%] h-[50%] rounded-full bg-indigo-900/20 blur-[120px]" />
        <div className="absolute bottom-[-20%] right-[-10%] w-[50%] h-[50%] rounded-full bg-violet-900/20 blur-[120px]" />
      </div>

      {/* Navbar */}
      <nav className="fixed top-0 w-full z-50 bg-[#0A0A0B]/80 backdrop-blur-xl border-b border-white/5 transition-all duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between h-20 items-center">
            <div className="flex items-center gap-3 cursor-pointer group">
              <div className="bg-gradient-to-tr from-indigo-500 to-violet-500 p-2.5 rounded-xl shadow-lg shadow-indigo-500/20 group-hover:shadow-indigo-500/40 transition-all duration-300">
                <Cloud className="w-6 h-6 text-white" />
              </div>
              <span className="text-2xl font-bold tracking-tight text-white">
                Storeasyy<span className="text-indigo-500">.</span>
              </span>
            </div>
            
            <div className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-400">
              <a href="#features" className="hover:text-white transition-colors">Features</a>
              <a href="#security" className="hover:text-white transition-colors">Security</a>
              <a href="#pricing" className="hover:text-white transition-colors">Pricing</a>
            </div>

            <div className="flex items-center gap-4">
              <Link to="/login" className="text-sm font-medium text-slate-300 hover:text-white transition-colors">
                Sign In
              </Link>
              <Link to="/register" className="relative group overflow-hidden rounded-full p-[1px]">
                <span className="absolute inset-0 bg-gradient-to-r from-indigo-500 via-violet-500 to-indigo-500 opacity-70 group-hover:opacity-100 transition-opacity duration-300 animate-[spin_4s_linear_infinite]" />
                <div className="relative text-sm font-medium text-white bg-[#0A0A0B] px-6 py-2.5 rounded-full transition-all group-hover:bg-opacity-0">
                  Get Started
                </div>
              </Link>
            </div>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <main className="relative pt-32 pb-24 lg:pt-48 lg:pb-32 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center flex flex-col items-center">
        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-indigo-300 text-sm font-medium mb-8 backdrop-blur-md">
          <Star className="w-4 h-4 text-yellow-500" />
          <span>The next generation of cloud storage</span>
        </div>
        
        <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-8 leading-tight">
          Secure cloud storage <br className="hidden sm:block" />
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-violet-400 to-indigo-400">
            without the compromise.
          </span>
        </h1>
        
        <p className="max-w-2xl text-lg md:text-xl text-slate-400 mx-auto mb-10 leading-relaxed">
          Storeasyy provides ultra-secure, lightning-fast file storage that works seamlessly across all your devices. Your digital life, simplified.
        </p>
        
        <div className="flex flex-col sm:flex-row justify-center gap-5 w-full sm:w-auto">
          <Link to="/register" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-white bg-indigo-600 hover:bg-indigo-500 shadow-[0_0_20px_rgba(79,70,229,0.3)] hover:shadow-[0_0_30px_rgba(79,70,229,0.5)] transition-all transform hover:-translate-y-1">
            Start for free
            <ChevronRight className="ml-2 w-5 h-5" />
          </Link>
          <Link to="/dashboard" className="inline-flex items-center justify-center px-8 py-4 text-base font-medium rounded-full text-white bg-white/5 border border-white/10 hover:bg-white/10 transition-all backdrop-blur-sm">
            Explore Dashboard
          </Link>
        </div>

        {/* Dashboard Mockup Preview */}
        <div className="mt-24 w-full max-w-5xl mx-auto relative perspective-[2000px]">
          <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0B] via-transparent to-transparent z-10 h-full w-full bottom-0 left-0" />
          <div className="rounded-2xl border border-white/10 bg-[#121214] shadow-2xl overflow-hidden transform rotate-x-12 scale-105 hover:rotate-x-0 outline outline-1 outline-white/5 hover:scale-100 transition-all duration-700 ease-out shadow-indigo-500/10">
            <div className="h-12 border-b border-white/5 flex items-center px-4 gap-2 bg-[#1A1A1D]">
              <div className="w-3 h-3 rounded-full bg-red-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-amber-500/80"></div>
              <div className="w-3 h-3 rounded-full bg-emerald-500/80"></div>
              <div className="ml-4 flex-1 flex justify-center">
                <div className="bg-[#242429] border border-white/5 rounded-md px-10 md:px-32 py-1 flex items-center gap-2">
                  <Lock className="w-3 h-3 text-emerald-500" />
                  <span className="text-xs text-slate-400">storeasyy.com/dashboard</span>
                </div>
              </div>
            </div>
            <div className="p-8 grid sm:grid-cols-4 gap-6 bg-[#0A0A0B]/50 backdrop-blur-sm">
              <MockupSidebar />
              <div className="col-span-3 grid sm:grid-cols-3 gap-6">
                <MockupCard icon={<HardDrive className="w-6 h-6 text-indigo-400" />} title="Documents" size="1.2 GB" color="bg-indigo-500/10 border-indigo-500/20" />
                <MockupCard icon={<Layout className="w-6 h-6 text-violet-400" />} title="Images" size="3.4 GB" color="bg-violet-500/10 border-violet-500/20" />
                <MockupCard icon={<Lock className="w-6 h-6 text-emerald-400" />} title="Private Vault" size="Secure" color="bg-emerald-500/10 border-emerald-500/20" />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Features Section */}
      <section id="features" className="py-24 relative z-10 border-t border-white/5 bg-[#0A0A0B]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <h2 className="text-3xl font-bold tracking-tight text-white md:text-5xl mb-6">Designed for modern teams</h2>
            <p className="text-xl text-slate-400">Everything you need to store, sync, and share files seamlessly without compromising on security.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <FeatureCard 
              icon={<Shield className="w-8 h-8 text-indigo-400" />}
              title="End-to-End Encryption"
              description="Your files are encrypted before they leave your device. Only you hold the keys to access your private data."
            />
            <FeatureCard 
              icon={<Zap className="w-8 h-8 text-amber-400" />}
              title="Hyper-Fast Transfers"
              description="Our optimized global network ensures your uploads and downloads are lightning fast, regardless of file size."
            />
            <FeatureCard 
              icon={<Globe className="w-8 h-8 text-sky-400" />}
              title="Access Anywhere"
              description="Your files are always with you. Access them from any device, anywhere in the world securely."
            />
            <FeatureCard 
              icon={<Share2 className="w-8 h-8 text-pink-400" />}
              title="Seamless Sharing"
              description="Share files and folders with customizable links, password protection, and expiration dates."
            />
            <FeatureCard 
              icon={<Search className="w-8 h-8 text-emerald-400" />}
              title="Smart Search"
              description="Find precisely what you need in milliseconds with our AI-powered deep search capabilities."
            />
            <FeatureCard 
              icon={<FolderLock className="w-8 h-8 text-violet-400" />}
              title="Private Vault"
              description="Keep your most critical files in a biometric-secured vault with an extra layer of encryption."
            />
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative z-10">
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-indigo-900/20 pointer-events-none" />
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="bg-[#121214] border border-white/10 rounded-3xl p-8 md:p-12 text-center md:text-left md:flex items-center justify-between overflow-hidden relative">
            <div className="absolute top-0 right-0 w-[500px] h-[500px] bg-indigo-500/20 rounded-full blur-[100px] -z-10 translate-x-1/3 -translate-y-1/3" />
            
            <div className="md:w-2/3 mb-8 md:mb-0 relative z-10">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Start your journey today.</h2>
              <p className="text-slate-400 text-lg md:text-xl">Get 200MB of secure cloud storage completely free. No credit card required.</p>
            </div>
            
            <div className="md:w-1/3 flex justify-center md:justify-end relative z-10">
              <Link to="/register" className="w-full sm:w-auto inline-flex items-center justify-center px-8 py-4 text-lg font-bold rounded-full text-[#0A0A0B] bg-white hover:bg-slate-200 hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)]">
                Get Started Free
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-[#0A0A0B] border-t border-white/5 py-16 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8 mb-12">
            <div className="flex items-center gap-3">
              <Cloud className="w-8 h-8 text-indigo-500" />
              <span className="text-2xl font-bold text-white">Storeasyy<span className="text-indigo-500">.</span></span>
            </div>
            
            <div className="flex flex-wrap gap-8 text-sm font-medium">
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Product</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Features</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Pricing</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Security</a>
              <a href="#" className="text-slate-400 hover:text-white transition-colors">Company</a>
            </div>
          </div>
          
          <div className="flex flex-col md:flex-row justify-between items-center pt-8 border-t border-white/5 text-sm text-slate-500">
            <p>&copy; {new Date().getFullYear()} Storeasyy Inc. All rights reserved.</p>
            <div className="flex gap-6 mt-4 md:mt-0">
              <a href="#" className="hover:text-white transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-white transition-colors">Terms of Service</a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

// Internal Components
const MockupSidebar = () => (
  <div className="hidden sm:flex flex-col gap-4 pr-6 border-r border-white/5">
    <div className="flex items-center gap-3 text-white bg-white/5 px-4 py-2 rounded-lg">
      <HardDrive className="w-4 h-4" /> <span className="text-sm font-medium">All Files</span>
    </div>
    <div className="flex items-center gap-3 text-slate-400 hover:text-white px-4 py-2 rounded-lg transition-colors cursor-pointer">
      <Star className="w-4 h-4" /> <span className="text-sm font-medium">Starred</span>
    </div>
    <div className="flex items-center gap-3 text-slate-400 hover:text-white px-4 py-2 rounded-lg transition-colors cursor-pointer">
      <Share2 className="w-4 h-4" /> <span className="text-sm font-medium">Shared</span>
    </div>
    <div className="mt-8">
      <div className="text-xs font-semibold text-slate-500 uppercase tracking-wider mb-3 px-4">Storage</div>
      <div className="px-4">
        <div className="w-full bg-white/5 rounded-full h-1.5 mb-2">
          <div className="bg-indigo-500 h-1.5 rounded-full w-[45%]" />
        </div>
        <div className="text-xs text-slate-400">4.5 GB of 10 GB used</div>
      </div>
    </div>
  </div>
);

const MockupCard = ({ icon, title, size, color }) => (
  <div className={`p-6 rounded-2xl border bg-white/5 backdrop-blur-md flex flex-col items-start gap-4 hover:-translate-y-1 transition-transform cursor-pointer group ${color}`}>
    <div className="p-3 rounded-xl bg-[#0A0A0B]/50 border border-white/5 group-hover:bg-white/5 transition-colors">
      {icon}
    </div>
    <div>
      <h3 className="font-semibold text-white">{title}</h3>
      <p className="text-sm text-slate-400 mt-1">{size}</p>
    </div>
  </div>
);

const FeatureCard = ({ icon, title, description }) => (
  <div className="p-8 rounded-3xl bg-white/[0.02] border border-white/5 hover:bg-white/[0.04] transition-colors group">
    <div className="w-14 h-14 rounded-2xl bg-white/[0.05] border border-white/10 flex items-center justify-center mb-6 group-hover:scale-110 group-hover:bg-indigo-500/10 group-hover:border-indigo-500/20 transition-all duration-300">
      {icon}
    </div>
    <h3 className="text-xl font-bold text-white mb-3">{title}</h3>
    <p className="text-slate-400 leading-relaxed">{description}</p>
  </div>
);

export default LandingPage;

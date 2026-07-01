import { useState, useEffect } from 'react';

export default function Profile() {
  const [profile, setProfile] = useState({
    fullName: 'Jane Doe',
    email: 'jane.doe@tvet.edu',
    track: 'Full-Stack Software Development'
  });
  const [isSaved, setIsSaved] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setIsSaved(true);
  };

  // Side-effect hook to auto-hide the "Saved Successfully" confirmation message after 3 seconds
  useEffect(() => {
    if (isSaved) {
      const timer = setTimeout(() => setIsSaved(false), 3000);
      return () => clearTimeout(timer);
    }
  }, [isSaved]);

  return (
    <div className="max-w-xl bg-white rounded-xl border border-slate-200 shadow-sm p-6">
      <h2 className="text-xl font-bold text-slate-800 mb-4">Student Profile Information</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
          <input 
            type="text" 
            value={profile.fullName} 
            onChange={(e) => setProfile({...profile, fullName: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Email Address</label>
          <input 
            type="email" 
            value={profile.email} 
            onChange={(e) => setProfile({...profile, email: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-1">Learning Track / Program</label>
          <input 
            type="text" 
            value={profile.track} 
            onChange={(e) => setProfile({...profile, track: e.target.value})}
            className="w-full border border-slate-300 rounded-lg px-3 py-2 text-slate-800 bg-slate-50 focus:outline-none"
          />
        </div>
        
        <button 
          type="submit" 
          className="bg-indigo-600 hover:bg-indigo-700 text-white font-medium px-4 py-2 rounded-lg transition-colors"
        >
          Save Changes
        </button>
      </form>

      {isSaved && (
        <div className="mt-4 p-3 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded-lg text-sm">
          Profile updated successfully!
        </div>
      )}
    </div>
  );
}
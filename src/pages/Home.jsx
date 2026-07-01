import { BookOpen, Award, Clock } from 'lucide-react';

export default function Home({ courses }) {
  const completedCount = courses.filter(c => c.completed).length;
  
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">Welcome Back, Student!</h1>
        <p className="text-slate-600">Track your progress and continue your learning journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-indigo-50 text-indigo-600 rounded-lg"><BookOpen size={24} /></div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Enrolled Courses</p>
            <p className="text-2xl font-bold text-slate-800">{courses.length}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-emerald-50 text-emerald-600 rounded-lg"><Award size={24} /></div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Completed Modules</p>
            <p className="text-2xl font-bold text-slate-800">{completedCount}</p>
          </div>
        </div>
        <div className="bg-white p-6 rounded-xl border border-slate-200 shadow-sm flex items-center gap-4">
          <div className="p-3 bg-amber-50 text-amber-600 rounded-lg"><Clock size={24} /></div>
          <div>
            <p className="text-sm text-slate-500 font-medium">Avg. Course Progress</p>
            <p className="text-2xl font-bold text-slate-800">
              {Math.round(courses.reduce((acc, c) => acc + (c.completed ? 100 : c.progress), 0) / courses.length)}%
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
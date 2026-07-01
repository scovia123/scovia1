import { CheckCircle2, Circle } from 'lucide-react';

export default function CourseCard({ course, onToggleComplete }) {
  return (
    <div className="group bg-white rounded-2xl border border-slate-200 p-6 shadow-sm hover:shadow-lg transition-all duration-300">
      <div className="flex justify-between items-start gap-4">
        <div className="flex-1">
          <span className="inline-block text-[10px] uppercase tracking-wider font-bold text-indigo-700 bg-indigo-50 px-2.5 py-0.5 rounded-full mb-3">
            {course.category}
          </span>
          <h3 className="text-xl font-bold text-slate-900 leading-tight mb-2">
            {course.title}
          </h3>
          <p className="text-sm text-slate-500 font-medium">
            {course.instructor}
          </p>
        </div>
        
        <button 
          onClick={() => onToggleComplete(course.id)}
          className="shrink-0 text-slate-300 hover:text-indigo-600 transition-colors duration-200"
        >
          {course.completed ? (
            <CheckCircle2 className="text-emerald-500" size={28} />
          ) : (
            <Circle size={28} />
          )}
        </button>
      </div>
      
      <div className="mt-6">
        <div className="flex justify-between text-xs font-semibold text-slate-500 mb-2">
          <span>Course Progress</span>
          <span>{course.completed ? '100' : course.progress}%</span>
        </div>
        <div className="w-full bg-slate-100 rounded-full h-2 overflow-hidden">
          <div 
            className="bg-indigo-600 h-2 rounded-full transition-all duration-500 ease-out" 
            style={{ width: `${course.completed ? 100 : course.progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}
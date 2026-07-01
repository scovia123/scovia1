import CourseCard from '../components/CourseCard';

export default function Courses({ courses, onToggleComplete }) {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Modules</h1>
        <p className="text-slate-600">Review, update progress, or mark active courses as completed.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {courses.map(course => (
          <CourseCard 
            key={course.id} 
            course={course} 
            onToggleComplete={onToggleComplete} 
          />
        ))}
      </div>
    </div>
  );
}
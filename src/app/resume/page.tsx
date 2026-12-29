import { 
  ChevronRight, 
  GraduationCap, 
  Briefcase,
} from "lucide-react";
import { EXPERIENCE_DATA, EDUCATION_DATA } from "../models/Resume";
// --- Component ---
export default function Resume() {
  return (
    <div className="space-y-12 max-w-3xl animate-slide-up p-4">
      <header>
        <h1 className="text-3xl font-bold text-gray-900 mb-2">Resume</h1>
        <p className="text-gray-600">
          My professional journey and education, starting with the most recent.
        </p>
      </header>

      {/* Experience Section */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-8 flex items-center gap-2">
          <Briefcase className="w-5 h-5" /> Work Experience
        </h2>
        
        {/* Timeline Container */}
        <div className="border-l-2 border-gray-200 ml-3 space-y-16 pl-8 relative pb-2">
          {EXPERIENCE_DATA.map((job, index) => (
            <div key={index} className="relative group">
              {/* Timeline Icon */}
              <div className={`absolute -left-[43px] top-0 h-8 w-8 rounded-full border-4 border-white flex items-center justify-center shadow-sm ${job.colors.timelineBg}`}>
                <job.icon className="w-3.5 h-3.5 text-white" />
              </div>
              
              <h3 className="text-lg font-bold text-gray-900">{job.company}</h3>
              <div className={`${job.colors.roleText} font-medium mb-1`}>{job.role}</div>
              <div className="text-sm text-gray-500 mb-4">{job.date}</div>
              
              <ul className="space-y-3">
                {job.points.map((point, pointIndex) => (
                  <li key={pointIndex} className="flex items-start gap-3 text-gray-600">
                    <ChevronRight className={`w-5 h-5 shrink-0 mt-0.5 ${job.colors.bulletIcon}`} />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section>
        <h2 className="text-xl font-semibold text-gray-900 mb-6 flex items-center gap-2">
          <GraduationCap className="w-5 h-5" /> Education
        </h2>
        <div className="grid grid-cols-1 gap-6">
          {EDUCATION_DATA.map((edu, index) => (
            <div 
              key={index}
              className={`bg-white p-6 rounded-lg border-l-4 shadow-md transition-all duration-300 hover:shadow-xl hover:scale-[1.01] hover:-translate-y-1 ${edu.borderColor}`}
            >
              <h3 className="text-lg font-bold text-gray-900">{edu.degree}</h3>
              <div className="text-gray-700 font-medium">{edu.school}</div>
              <div className="text-sm text-gray-400 mt-2">{edu.date}</div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

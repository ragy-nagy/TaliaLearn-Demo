'use client';

import { Clock, AlertCircle, CheckCircle2, ChevronRight, BrainCircuit } from 'lucide-react';

export function AssessmentsTab({ 
  viewRole = 'TEACHER',
  demoAssessments = [],
  onAssessmentClick = () => {}
}: { 
  viewRole?: 'TEACHER' | 'STUDENT',
  demoAssessments?: any[],
  onAssessmentClick?: (id: string) => void
}) {
  const isStudent = viewRole === 'STUDENT';

  return (
    <div className="p-6 max-w-5xl mx-auto">
      <div className={`grid grid-cols-1 md:grid-cols-3 gap-6 mb-8 ${isStudent ? 'md:grid-cols-2' : ''}`}>
        {!isStudent && (
          <div className="bg-gradient-to-br from-indigo-500 to-purple-600 rounded-3xl p-6 text-white shadow-none border border-indigo-500 relative overflow-hidden group cursor-pointer">
            <div className="absolute top-0 right-0 p-4 opacity-20 group-hover:opacity-30 transition-opacity">
              <BrainCircuit size={80} />
            </div>
            <h3 className="text-lg font-bold mb-1">AI Generator</h3>
            <p className="text-indigo-100 text-sm mb-4">Create a quiz in seconds</p>
            <button className="bg-white/20 hover:bg-white/30 backdrop-blur-md px-4 py-2 rounded-xl text-sm font-medium transition-colors border border-white/10 shadow-none">
              Start Generating
            </button>
          </div>
        )}
        
        <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-none">
          <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">
            {isStudent ? 'My Cumulative Grade' : 'Class Average Score'}
          </h3>
          <p className="text-3xl font-bold text-slate-800">
            {isStudent ? '92%' : '84%'}
          </p>
          <p className="text-green-500 text-xs mt-1 flex items-center gap-1 font-medium">
            <span className="bg-green-50 px-1.5 py-0.5 rounded-md border border-green-100">↑ 2.4%</span> vs last week
          </p>
        </div>

        {!isStudent ? (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-none">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Pending Grading</h3>
            <p className="text-3xl font-bold text-slate-800">12</p>
            <p className="text-amber-500 text-xs mt-1 font-medium">Submissions to review</p>
          </div>
        ) : (
          <div className="bg-white rounded-3xl p-6 border border-slate-100 shadow-none">
            <h3 className="text-slate-500 text-xs font-bold uppercase tracking-wider mb-2">Upcoming Deadlines</h3>
            <p className="text-3xl font-bold text-slate-800">2</p>
            <p className="text-indigo-500 text-xs mt-1 font-medium">Assessments due this week</p>
          </div>
        )}
      </div>

      <h3 className="text-lg font-bold text-slate-800 mb-4">Active Assessments</h3>
      <div className="space-y-3">
        {demoAssessments.map((assessment) => (
          <div key={assessment.id} onClick={() => isStudent ? onAssessmentClick(assessment.id) : null} className={`bg-white p-4 rounded-2xl border border-slate-100 transition-all flex items-center justify-between group shadow-none ${isStudent ? 'cursor-pointer hover:border-indigo-100 hover:bg-slate-50/50' : ''}`}>
            <div className="flex items-center gap-4">
              <div className={`w-12 h-12 rounded-xl flex items-center justify-center
                ${assessment.status === 'NOT_STARTED' ? 'bg-indigo-50 text-indigo-600 border border-indigo-100' :
                  assessment.status === 'PENDING_REVIEW' ? 'bg-amber-50 text-amber-500 border border-amber-100' :
                  'bg-emerald-50 text-emerald-500 border border-emerald-100'
                }`}
              >
                {assessment.status === 'NOT_STARTED' ? <Clock size={24} /> :
                 assessment.status === 'PENDING_REVIEW' ? <AlertCircle size={24} /> :
                 <CheckCircle2 size={24} />}
              </div>
              <div>
                <h4 className="font-bold text-slate-800">{assessment.title}</h4>
                <div className="flex items-center gap-3 text-xs text-slate-500 mt-1">
                  <span className="uppercase font-medium tracking-wide bg-slate-100 px-2 py-0.5 rounded-md">{assessment.type}</span>
                  <span>{assessment.timeLimit}</span>
                  <span>•</span>
                  <span>{assessment.totalPoints} Points</span>
                </div>
              </div>
            </div>

            <div className="flex items-center gap-6">
              <div className="text-right">
                <p className="text-xs text-slate-400 uppercase">{assessment.status === 'COMPLETED' ? 'Grade' : 'Due Date'}</p>
                <p className={`text-sm font-medium ${assessment.status === 'NOT_STARTED' ? 'text-red-500' : 'text-slate-700'}`}>
                  {assessment.status === 'COMPLETED' ? assessment.grade : assessment.dueDate}
                </p>
              </div>
              {isStudent && (
                 <button className="w-10 h-10 rounded-full bg-slate-50 flex items-center justify-center text-slate-400 group-hover:bg-indigo-600 group-hover:text-white transition-all shadow-none">
                    <ChevronRight size={20} />
                 </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

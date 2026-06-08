import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { ArrowLeft, Clock, UploadCloud, CheckCircle2, FileText, ChevronRight, ChevronLeft } from 'lucide-react';
import { DemoAssessment } from '@/app/courses/[courseId]/page';

interface AssessmentComponentProps {
  assessment: DemoAssessment;
  onClose: () => void;
  onStartQuiz?: () => void;
  onStartAssignment?: () => void;
  onComplete: (status: 'COMPLETED' | 'PENDING_REVIEW', grade: string) => void;
}

export function AssessmentLanding({ assessment, onClose, onStartQuiz, onStartAssignment }: AssessmentComponentProps) {
  return (
    <div className="flex-1 bg-[#FAFAFA] flex flex-col h-full overflow-hidden">
      <header className="px-8 py-6 bg-white border-b border-slate-100 flex items-center shrink-0">
        <button onClick={onClose} className="mr-4 p-2 text-slate-400 hover:bg-slate-50 hover:text-slate-600 rounded-xl transition-colors shadow-none">
          <ArrowLeft size={20} />
        </button>
        <div>
          <h1 className="text-2xl font-bold text-slate-800">{assessment.title}</h1>
          <p className="text-sm font-medium text-slate-400">MATH 301 • Advanced Linear Algebra</p>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-8 flex justify-center">
        <div className="w-full max-w-3xl bg-white border border-slate-100 rounded-3xl p-10 shadow-none">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10 pb-10 border-b border-slate-100">
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Due</div>
              <div className="font-semibold text-slate-800">{assessment.dueDate}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Points</div>
              <div className="font-semibold text-slate-800">{assessment.totalPoints}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Time Limit</div>
              <div className="font-semibold text-slate-800">{assessment.timeLimit}</div>
            </div>
            <div>
              <div className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Attempts</div>
              <div className="font-semibold text-slate-800">1 Allowed</div>
            </div>
          </div>

          <div className="mb-10">
            <h3 className="text-lg font-bold text-slate-800 mb-4">Instructions</h3>
            <p className="text-slate-600 leading-relaxed">{assessment.instructions}</p>
          </div>

          <div className="flex justify-end">
            <button 
              onClick={assessment.type === 'quiz' ? onStartQuiz : onStartAssignment}
              disabled={assessment.status !== 'NOT_STARTED'}
              className="px-8 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-base font-bold transition-all shadow-none disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {assessment.status === 'NOT_STARTED' 
                ? (assessment.type === 'quiz' ? 'Start Quiz' : 'Start Assignment') 
                : (assessment.status === 'COMPLETED' ? 'Completed' : 'Pending Review')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export function QuizEngine({ assessment, onClose, onComplete }: AssessmentComponentProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [answers, setAnswers] = useState<Record<number, string>>({});
  const [isCompleted, setIsCompleted] = useState(false);

  const questions = [
    { question: 'What is the determinant of a 2x2 identity matrix?', options: ['0', '1', '2', 'Undefined'] },
    { question: 'Which of the following is equivalent to A + B?', options: ['B * A', 'B - A', 'B + A', 'A * B'] }
  ];

  if (isCompleted) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Quiz Completed!</h2>
          <div className="inline-block px-6 py-3 bg-slate-50 text-slate-700 font-bold rounded-2xl mb-8 border border-slate-100">
            Scored: {assessment.totalPoints}/{assessment.totalPoints}
          </div>
          <div>
            <button onClick={onClose} className="px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-colors shadow-none">
              Return to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white flex flex-col h-full overflow-hidden">
      <header className="px-8 py-4 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <div className="text-sm font-bold text-slate-800">Question {currentStep + 1} of {questions.length}</div>
        </div>
        <div className="flex items-center gap-2 bg-white px-4 py-2 rounded-xl border border-slate-200">
          <Clock size={16} className="text-slate-400" />
          <span className="text-sm font-bold text-slate-700">29:59</span>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-12 flex justify-center">
        <div className="w-full max-w-2xl">
          <h2 className="text-2xl font-bold text-slate-800 mb-8">{questions[currentStep].question}</h2>
          
          <div className="space-y-4">
            {questions[currentStep].options.map((opt) => (
              <button 
                key={opt}
                onClick={() => setAnswers({...answers, [currentStep]: opt})}
                className={`w-full text-left p-5 rounded-2xl border transition-colors shadow-none font-medium text-lg
                  ${answers[currentStep] === opt ? 'bg-indigo-50 border-indigo-500 text-indigo-700' : 'bg-white border-slate-200 text-slate-700 hover:border-indigo-300'}`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>
      </div>

      <footer className="px-8 py-6 bg-white border-t border-slate-100 flex items-center justify-between shrink-0">
        <button 
          onClick={() => setCurrentStep(prev => Math.max(0, prev - 1))}
          disabled={currentStep === 0}
          className="px-6 py-3 bg-slate-50 hover:bg-slate-100 text-slate-700 rounded-xl font-bold transition-colors shadow-none flex items-center gap-2 disabled:opacity-50"
        >
          <ChevronLeft size={16} /> Previous
        </button>
        
        {currentStep < questions.length - 1 ? (
          <button 
            onClick={() => setCurrentStep(prev => prev + 1)}
            disabled={!answers[currentStep]}
            className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl font-bold transition-colors shadow-none flex items-center gap-2 disabled:opacity-50"
          >
            Next <ChevronRight size={16} />
          </button>
        ) : (
          <button 
            onClick={() => {
              setIsCompleted(true);
              onComplete('COMPLETED', `${assessment.totalPoints}/${assessment.totalPoints}`);
            }}
            disabled={!answers[currentStep]}
            className="px-8 py-3 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl font-bold transition-colors shadow-none"
          >
            Submit Quiz
          </button>
        )}
      </footer>
    </div>
  );
}

export function AssignmentEngine({ assessment, onClose, onComplete }: AssessmentComponentProps) {
  const [uploadProgress, setUploadProgress] = useState(0);
  const [uploadSuccess, setUploadSuccess] = useState(false);

  if (uploadSuccess) {
    return (
      <div className="flex-1 bg-white flex items-center justify-center h-full">
        <div className="text-center">
          <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto mb-6">
            <CheckCircle2 size={40} />
          </div>
          <h2 className="text-3xl font-bold text-slate-800 mb-4">Successfully Submitted</h2>
          <p className="text-slate-500 mb-8 font-medium">Your assignment has been submitted and is pending review.</p>
          <div>
            <button onClick={onClose} className="px-8 py-3 bg-slate-800 hover:bg-slate-900 text-white rounded-xl font-bold transition-colors shadow-none">
              Return to Course
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="flex-1 bg-white flex flex-col h-full overflow-hidden">
      <header className="px-8 py-6 bg-slate-50 border-b border-slate-100 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-4">
          <button onClick={onClose} className="p-2 text-slate-400 hover:bg-slate-200 hover:text-slate-600 rounded-xl transition-colors shadow-none">
            <ArrowLeft size={20} />
          </button>
          <div>
            <h1 className="text-xl font-bold text-slate-800">{assessment.title}</h1>
          </div>
        </div>
      </header>

      <div className="flex-1 overflow-y-auto p-12 flex justify-center">
        <div className="w-full max-w-3xl space-y-10">
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-4">Assignment Prompt</h2>
            <div className="bg-slate-50 border border-slate-100 p-6 rounded-2xl text-slate-700 leading-relaxed">
              {assessment.instructions}
            </div>
          </div>
          
          <div>
            <h2 className="text-lg font-bold text-slate-800 mb-4">Your Submission</h2>
            
            <div className="border-2 border-dashed border-slate-200 rounded-3xl p-12 text-center hover:bg-slate-50 transition-colors">
              <UploadCloud className="mx-auto text-slate-400 mb-4" size={48} />
              <p className="text-slate-700 font-bold mb-1 text-lg">Drag & Drop your file here</p>
              <p className="text-slate-400 text-sm mb-8 font-medium">PDF, DOCX, or PPTX up to 50MB</p>
              <button className="px-6 py-3 bg-white border border-slate-200 text-slate-700 font-bold rounded-xl hover:bg-slate-50 transition-colors shadow-none">
                Browse Files
              </button>
            </div>
            
            {uploadProgress > 0 && (
              <div className="mt-6 space-y-2">
                <div className="flex justify-between text-sm font-bold">
                  <span className="text-slate-600 flex items-center gap-2"><FileText size={16} className="text-blue-500" /> physics_lab_report_final.pdf</span>
                  <span className="text-blue-600">{uploadProgress}%</span>
                </div>
                <div className="w-full h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 rounded-full transition-all duration-300" style={{ width: `${uploadProgress}%` }} />
                </div>
              </div>
            )}

            <div className="mt-8 flex justify-end">
              <button 
                disabled={uploadProgress > 0}
                onClick={() => {
                  setUploadProgress(10);
                  const interval = setInterval(() => {
                    setUploadProgress(prev => {
                      if (prev >= 100) {
                        clearInterval(interval);
                        setTimeout(() => {
                          setUploadSuccess(true);
                          onComplete('PENDING_REVIEW', '-');
                        }, 500);
                        return 100;
                      }
                      return prev + 15;
                    });
                  }, 150);
                }}
                className="px-8 py-3 bg-teal-600 hover:bg-teal-700 text-white rounded-xl font-bold transition-colors shadow-none disabled:opacity-50 text-lg"
              >
                {uploadProgress > 0 ? 'Uploading...' : 'Submit Assignment'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

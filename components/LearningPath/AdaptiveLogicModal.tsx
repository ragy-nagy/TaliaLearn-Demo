'use client';

import { useState, useEffect } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  X, Wand2, Split, Target, BookOpen, Award, 
  AlertCircle, CheckCircle2, HelpCircle,
  TrendingUp, Users, Plus, Trash2, Edit2, Check, ArrowRight
} from 'lucide-react';

interface AdaptiveLogicModalProps {
  isOpen: boolean;
  onClose: () => void;
  unitTitle: string;
}

interface MasteryPath {
  id: string;
  status: 'active' | 'pending';
  trigger: {
    assessment: string;
    threshold: number;
  };
  remedial: {
    actions: string[];
    impactCount: number;
  };
  progress: {
    actions: string[];
    impactCount: number;
  };
  aiReasoning?: string;
}

export function AdaptiveLogicModal({ isOpen, onClose, unitTitle }: AdaptiveLogicModalProps) {
  const [mounted, setMounted] = useState(false);
  const [isAiGenerating, setIsAiGenerating] = useState(false);
  
  // Mock Data: 2 Active Paths, 1 Pending AI Proposal
  const [paths, setPaths] = useState<MasteryPath[]>([
    {
      id: 'path-1',
      status: 'active',
      trigger: { assessment: '1.3 Basic Operations Quiz', threshold: 70 },
      remedial: { actions: ['Unlock Review Video', 'Assign Practice Worksheet'], impactCount: 4 },
      progress: { actions: ['Unlock Next Unit'], impactCount: 18 }
    },
    {
      id: 'path-2',
      status: 'active',
      trigger: { assessment: 'Unit 1 Final Exam', threshold: 80 },
      remedial: { actions: ['Schedule 1:1 Session'], impactCount: 2 },
      progress: { actions: ['Award "Matrix Master" Badge', 'Unlock Advanced Project'], impactCount: 12 }
    },
    {
      id: 'path-ai-1',
      status: 'pending',
      trigger: { assessment: '2.1 Vector Spaces Check', threshold: 65 },
      remedial: { actions: ['Unlock "Vectors 101" Video'], impactCount: 0 },
      progress: { actions: ['Unlock 2.2 Subspaces'], impactCount: 0 },
      aiReasoning: 'Based on historical data, students struggling here benefit from immediate visual reinforcement.'
    }
  ]);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMounted(true);
  }, []);

  const handleAiDraftStrategy = () => {
    setIsAiGenerating(true);
    setTimeout(() => {
      setIsAiGenerating(false);
      const newProposal: MasteryPath = {
        id: `path-ai-${Date.now()}`,
        status: 'pending',
        trigger: { assessment: '1.2 Matrix Notation Quiz', threshold: 75 },
        remedial: { actions: ['Assign "Notation Drills"'], impactCount: 0 },
        progress: { actions: ['Unlock 1.3 Basic Operations'], impactCount: 0 },
        aiReasoning: 'Early intervention on notation prevents compounding errors in later complex operations.'
      };
      setPaths(prev => [...prev, newProposal]);
    }, 1500);
  };

  const handleAcceptPath = (id: string) => {
    setPaths(prev => prev.map(p => p.id === id ? { ...p, status: 'active' } : p));
  };

  const handleRejectPath = (id: string) => {
    setPaths(prev => prev.filter(p => p.id !== id));
  };

  const handleDeletePath = (id: string) => {
    setPaths(prev => prev.filter(p => p.id !== id));
  };

  if (!mounted) return null;

  const modalContent = (
    <AnimatePresence>
      {isOpen && (
        <>
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/30 backdrop-blur-sm z-[100]"
          />

          {/* Modal */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="fixed inset-0 m-auto w-full max-w-4xl h-[85vh] bg-[#FAFAFA] rounded-[24px] shadow-2xl border border-white/50 z-[110] overflow-hidden flex flex-col"
          >
            {/* Header */}
            <div className="p-6 border-b border-slate-200/60 bg-white/80 backdrop-blur-md flex justify-between items-center shrink-0 sticky top-0 z-10">
              <div>
                <h3 className="text-xl font-bold text-slate-800 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-indigo-100 text-indigo-600 flex items-center justify-center shadow-sm">
                    <Split size={20} />
                  </div>
                  Mastery Path Designer
                </h3>
                <p className="text-sm text-slate-500 mt-1 ml-[52px]">
                  Strategize adaptive learning flows for <span className="font-semibold text-slate-700">{unitTitle}</span>
                </p>
              </div>
              <div className="flex items-center gap-3">
                 <button 
                  onClick={handleAiDraftStrategy}
                  disabled={isAiGenerating}
                  className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-5 py-2.5 rounded-xl text-sm font-bold hover:shadow-lg hover:shadow-indigo-200 transition-all disabled:opacity-70 flex items-center gap-2"
                >
                  {isAiGenerating ? (
                    <Wand2 size={16} className="animate-spin" />
                  ) : (
                    <Wand2 size={16} />
                  )}
                  {isAiGenerating ? 'Drafting...' : 'Draft Full Unit Strategy'}
                </button>
                <button 
                  onClick={onClose}
                  className="w-10 h-10 flex items-center justify-center hover:bg-slate-100 rounded-full text-slate-400 transition-colors"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            {/* Scrollable Content */}
            <div className="p-8 overflow-y-auto custom-scrollbar flex-1 space-y-8">
              
              {/* Active Paths Section */}
              <section>
                <div className="flex items-center justify-between mb-4">
                  <h4 className="text-sm font-bold text-slate-400 uppercase tracking-wider flex items-center gap-2">
                    <CheckCircle2 size={14} /> Active Mastery Paths
                  </h4>
                  <span className="bg-slate-100 text-slate-500 text-xs font-bold px-2.5 py-1 rounded-full">{paths.filter(p => p.status === 'active').length} Active</span>
                </div>
                
                <div className="space-y-4">
                  {paths.filter(p => p.status === 'active').map(path => (
                    <PathCard 
                      key={path.id} 
                      path={path} 
                      onDelete={() => handleDeletePath(path.id)}
                    />
                  ))}
                </div>
              </section>

              {/* Pending AI Proposals Section */}
              {paths.some(p => p.status === 'pending') && (
                <section className="relative">
                  <div className="absolute -left-4 top-0 bottom-0 w-1 bg-gradient-to-b from-purple-400 to-indigo-400 rounded-full opacity-30" />
                  <div className="flex items-center justify-between mb-4 pl-2">
                    <h4 className="text-sm font-bold text-purple-600 uppercase tracking-wider flex items-center gap-2">
                      <Wand2 size={14} /> AI Proposals (Pending Review)
                    </h4>
                    <span className="bg-purple-100 text-purple-600 text-xs font-bold px-2.5 py-1 rounded-full animate-pulse">
                      {paths.filter(p => p.status === 'pending').length} New
                    </span>
                  </div>

                  <div className="space-y-4 pl-2">
                    {paths.filter(p => p.status === 'pending').map(path => (
                      <PathCard 
                        key={path.id} 
                        path={path} 
                        isPending 
                        onAccept={() => handleAcceptPath(path.id)}
                        onReject={() => handleRejectPath(path.id)}
                      />
                    ))}
                  </div>
                </section>
              )}

              {/* Add New Path Button */}
              <button className="w-full py-4 border-2 border-dashed border-slate-200 rounded-2xl text-slate-400 font-bold hover:border-indigo-300 hover:text-indigo-600 hover:bg-indigo-50/50 transition-all flex items-center justify-center gap-2 group">
                <div className="w-8 h-8 rounded-full bg-slate-100 text-slate-400 flex items-center justify-center group-hover:bg-indigo-100 group-hover:text-indigo-600 transition-colors">
                  <Plus size={18} />
                </div>
                Add New Mastery Path manually
              </button>

            </div>
          </motion.div>
        </>
      )}
    </AnimatePresence>
  );

  return createPortal(modalContent, document.body);
}

// Sub-component for individual Path Cards
function PathCard({ 
  path, 
  isPending = false, 
  onAccept, 
  onReject, 
  onDelete 
}: { 
  path: MasteryPath, 
  isPending?: boolean, 
  onAccept?: () => void, 
  onReject?: () => void, 
  onDelete?: () => void 
}) {
  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-2xl border p-5 relative group transition-all
        ${isPending 
          ? 'border-purple-200 shadow-lg shadow-purple-50/50 ring-1 ring-purple-100' 
          : 'border-slate-200 shadow-sm hover:shadow-md hover:border-indigo-200'
        }`}
    >
      {/* AI Reasoning Badge for Pending */}
      {isPending && path.aiReasoning && (
        <div className="mb-4 bg-purple-50 border border-purple-100 rounded-xl p-3 flex gap-3 items-start">
          <Wand2 size={16} className="text-purple-600 mt-0.5 shrink-0" />
          <div>
            <p className="text-xs font-bold text-purple-700 mb-0.5">AI Suggestion</p>
            <p className="text-xs text-slate-600 leading-relaxed">{path.aiReasoning}</p>
          </div>
        </div>
      )}

      <div className="flex gap-6 items-start">
        
        {/* Trigger Section */}
        <div className="w-1/3 space-y-3">
          <div className="flex items-center gap-2 mb-1">
            <div className="bg-slate-100 text-slate-500 p-1.5 rounded-lg">
              <Target size={16} />
            </div>
            <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Trigger</span>
          </div>
          
          <div className="bg-slate-50 rounded-xl p-3 border border-slate-100">
            <p className="font-bold text-slate-700 text-sm mb-2">{path.trigger.assessment}</p>
            <div className="flex items-center gap-3">
              <div className="flex-1 h-1.5 bg-slate-200 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-indigo-500 rounded-full" 
                  style={{ width: `${path.trigger.threshold}%` }} 
                />
              </div>
              <span className="text-xs font-bold text-indigo-600">{path.trigger.threshold}%</span>
            </div>
          </div>
        </div>

        {/* Arrow */}
        <div className="pt-12 text-slate-300">
          <ArrowRight size={20} />
        </div>

        {/* Branches Section */}
        <div className="flex-1 grid grid-cols-2 gap-4">
          
          {/* Remedial Branch */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-rose-500 uppercase tracking-wider bg-rose-50 px-2 py-0.5 rounded-md border border-rose-100">
                &lt; {path.trigger.threshold}%
              </span>
              {!isPending && (
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Users size={10} /> {path.remedial.impactCount}
                </span>
              )}
            </div>
            <div className="bg-rose-50/30 border border-rose-100 rounded-xl p-3 min-h-[80px]">
              <ul className="space-y-1.5">
                {path.remedial.actions.map((action, i) => (
                  <li key={i} className="text-xs font-medium text-slate-600 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-rose-400 mt-1.5 shrink-0" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Progress Branch */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-wider bg-emerald-50 px-2 py-0.5 rounded-md border border-emerald-100">
                &ge; {path.trigger.threshold}%
              </span>
              {!isPending && (
                <span className="text-[10px] text-slate-400 flex items-center gap-1">
                  <Users size={10} /> {path.progress.impactCount}
                </span>
              )}
            </div>
            <div className="bg-emerald-50/30 border border-emerald-100 rounded-xl p-3 min-h-[80px]">
              <ul className="space-y-1.5">
                {path.progress.actions.map((action, i) => (
                  <li key={i} className="text-xs font-medium text-slate-600 flex items-start gap-1.5">
                    <span className="w-1 h-1 rounded-full bg-emerald-400 mt-1.5 shrink-0" />
                    {action}
                  </li>
                ))}
              </ul>
            </div>
          </div>

        </div>
      </div>

      {/* Action Buttons */}
      <div className="absolute top-4 right-4 flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
        {isPending ? (
          <>
            <button 
              onClick={onReject}
              className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 rounded-lg transition-colors shadow-sm" 
              title="Reject"
            >
              <X size={16} />
            </button>
            <button className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-indigo-500 hover:border-indigo-200 rounded-lg transition-colors shadow-sm" title="Edit">
              <Edit2 size={16} />
            </button>
            <button 
              onClick={onAccept}
              className="p-2 bg-indigo-600 text-white hover:bg-indigo-700 rounded-lg transition-colors shadow-md shadow-indigo-200" 
              title="Accept"
            >
              <Check size={16} />
            </button>
          </>
        ) : (
          <>
            <button className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-indigo-500 hover:border-indigo-200 rounded-lg transition-colors shadow-sm" title="Edit">
              <Edit2 size={16} />
            </button>
            <button 
              onClick={onDelete}
              className="p-2 bg-white border border-slate-200 text-slate-400 hover:text-rose-500 hover:border-rose-200 rounded-lg transition-colors shadow-sm" 
              title="Delete"
            >
              <Trash2 size={16} />
            </button>
          </>
        )}
      </div>
    </motion.div>
  );
}

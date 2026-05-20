import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Code, 
  Brain, 
  Network, 
  Server, 
  Cpu, 
  CheckCircle2, 
  Circle, 
  ChevronRight,
  Terminal,
  Layers,
  Rocket,
  Copy,
  Check
} from 'lucide-react';
import { roadmapData, frontendRecommendation, Month, Week, Day, Task } from './data';

const iconMap: Record<string, React.ReactNode> = {
  code: <Code className="w-5 h-5" />,
  brain: <Brain className="w-5 h-5" />,
  network: <Network className="w-5 h-5" />,
  server: <Server className="w-5 h-5" />,
  cpu: <Cpu className="w-5 h-5" />
};

export default function App() {
  const [activeMonth, setActiveMonth] = useState<number>(1);
  const [completedTasks, setCompletedTasks] = useState<Set<string>>(new Set());
  const [expandedWeeks, setExpandedWeeks] = useState<Set<number>>(new Set([1]));
  const [copiedTaskId, setCopiedTaskId] = useState<string | null>(null);

  // Load completed tasks from local storage
  useEffect(() => {
    const saved = localStorage.getItem('ai-platform-roadmap-progress');
    if (saved) {
      try {
        setCompletedTasks(new Set(JSON.parse(saved)));
      } catch (e) {
        console.error("Failed to parse progress", e);
      }
    }
  }, []);

  // Save completed tasks to local storage
  useEffect(() => {
    localStorage.setItem('ai-platform-roadmap-progress', JSON.stringify(Array.from(completedTasks)));
  }, [completedTasks]);

  const toggleTask = (taskId: string) => {
    setCompletedTasks(prev => {
      const next = new Set(prev);
      if (next.has(taskId)) {
        next.delete(taskId);
      } else {
        next.add(taskId);
      }
      return next;
    });
  };

  const handleCopyTask = (e: React.MouseEvent, task: Task) => {
    e.stopPropagation(); // Prevent toggling the task completion
    const textToCopy = `${task.text}\n${task.description || ''}`;
    navigator.clipboard.writeText(textToCopy).then(() => {
      setCopiedTaskId(task.id);
      setTimeout(() => setCopiedTaskId(null), 2000);
    });
  };

  const toggleWeek = (weekNumber: number) => {
    setExpandedWeeks(prev => {
      const next = new Set(prev);
      if (next.has(weekNumber)) {
        next.delete(weekNumber);
      } else {
        next.add(weekNumber);
      }
      return next;
    });
  };

  const currentMonthData = roadmapData.find(m => m.monthNumber === activeMonth);

  // Calculate progress
  const totalTasks = roadmapData.flatMap(m => m.weeks).flatMap(w => w.days).flatMap(d => d.tasks).length;
  const progressPercentage = Math.round((completedTasks.size / totalTasks) * 100) || 0;

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col md:flex-row font-sans selection:bg-primary selection:text-primary-foreground">
      
      {/* Sidebar */}
      <aside className="w-full md:w-80 bg-card border-r border-border flex flex-col h-auto md:h-screen sticky top-0 z-10">
        <div className="p-6 border-b border-border">
          <div className="flex items-center gap-3 mb-2">
            <div className="p-2 bg-primary/10 text-primary rounded-lg">
              <Terminal className="w-6 h-6" />
            </div>
            <h1 className="text-xl font-bold tracking-tight">AI Platform Eng.</h1>
          </div>
          <p className="text-sm text-muted-foreground">DevOps to AI-Assisted Platform Engineer Roadmap</p>
          
          <div className="mt-6">
            <div className="flex justify-between text-xs mb-2">
              <span className="font-medium text-muted-foreground">Overall Progress</span>
              <span className="font-bold">{progressPercentage}%</span>
            </div>
            <div className="h-2 w-full bg-secondary rounded-full overflow-hidden">
              <motion.div 
                className="h-full bg-primary"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              />
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto p-4 space-y-2">
          {roadmapData.map((month) => {
            const isActive = activeMonth === month.monthNumber;
            return (
              <button
                key={month.monthNumber}
                onClick={() => setActiveMonth(month.monthNumber)}
                className={`w-full flex items-start gap-3 p-3 rounded-xl text-left transition-all duration-200 ${
                  isActive 
                    ? 'bg-primary text-primary-foreground shadow-md' 
                    : 'hover:bg-secondary text-muted-foreground hover:text-foreground'
                }`}
              >
                <div className={`mt-0.5 ${isActive ? 'text-primary-foreground' : 'text-primary'}`}>
                  {iconMap[month.icon]}
                </div>
                <div>
                  <div className="font-semibold text-sm">Month {month.monthNumber}</div>
                  <div className={`text-xs mt-1 line-clamp-2 ${isActive ? 'text-primary-foreground/80' : 'text-muted-foreground'}`}>
                    {month.title}
                  </div>
                </div>
              </button>
            );
          })}
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-background">
        <div className="max-w-4xl mx-auto p-6 md:p-10">
          
          {/* Frontend Recommendation Card */}
          <div className="mb-10 bg-gradient-to-br from-secondary to-background border border-border rounded-2xl p-6 shadow-sm">
            <div className="flex items-center gap-3 mb-4">
              <Layers className="w-6 h-6 text-primary" />
              <h2 className="text-lg font-bold">{frontendRecommendation.title}</h2>
            </div>
            <ul className="space-y-3">
              {frontendRecommendation.reasoning.map((reason, idx) => (
                <li key={idx} className="flex items-start gap-3 text-sm text-muted-foreground">
                  <div className="mt-1 w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
                  <p>{reason}</p>
                </li>
              ))}
            </ul>
          </div>

          {/* Active Month Header */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeMonth}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-10">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 text-primary text-xs font-semibold mb-4">
                  <Rocket className="w-3.5 h-3.5" />
                  Month {currentMonthData?.monthNumber}
                </div>
                <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4 text-foreground">
                  {currentMonthData?.title}
                </h2>
                <p className="text-lg text-muted-foreground max-w-2xl">
                  {currentMonthData?.description}
                </p>
              </div>

              {/* Weeks & Days */}
              <div className="space-y-6">
                {currentMonthData?.weeks.map((week) => {
                  const isExpanded = expandedWeeks.has(week.weekNumber);
                  
                  // Calculate week progress
                  const weekTasks = week.days.flatMap(d => d.tasks);
                  const completedWeekTasks = weekTasks.filter(t => completedTasks.has(t.id)).length;
                  const weekProgress = Math.round((completedWeekTasks / weekTasks.length) * 100) || 0;

                  return (
                    <div key={week.weekNumber} className="border border-border rounded-2xl overflow-hidden bg-card shadow-sm">
                      <button
                        onClick={() => toggleWeek(week.weekNumber)}
                        className="w-full flex items-center justify-between p-5 bg-secondary/50 hover:bg-secondary transition-colors"
                      >
                        <div className="flex items-center gap-4 text-left">
                          <div className="flex items-center justify-center w-10 h-10 rounded-full bg-background border border-border font-bold text-primary">
                            W{week.weekNumber}
                          </div>
                          <div>
                            <h3 className="font-bold text-lg">{week.title}</h3>
                            <p className="text-sm text-muted-foreground">{week.focus}</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-4">
                          <div className="hidden md:flex items-center gap-2 text-xs font-medium text-muted-foreground">
                            <span>{weekProgress}%</span>
                            <div className="w-16 h-1.5 bg-background rounded-full overflow-hidden">
                              <div className="h-full bg-primary" style={{ width: `${weekProgress}%` }} />
                            </div>
                          </div>
                          <ChevronRight className={`w-5 h-5 text-muted-foreground transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`} />
                        </div>
                      </button>

                      <AnimatePresence>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: 'auto', opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.3 }}
                            className="overflow-hidden"
                          >
                            <div className="p-5 space-y-8 bg-card">
                              {week.days.map((day) => (
                                <div key={day.dayNumber} className="relative pl-6 md:pl-8 border-l-2 border-secondary">
                                  <div className="absolute -left-[9px] top-1 w-4 h-4 rounded-full bg-background border-2 border-primary" />
                                  
                                  <div className="mb-4">
                                    <div className="text-xs font-bold text-primary mb-1 uppercase tracking-wider">Day {day.dayNumber}</div>
                                    <h4 className="text-lg font-semibold">{day.title}</h4>
                                    <p className="text-sm text-muted-foreground mt-1">{day.description}</p>
                                  </div>

                                  <div className="space-y-3">
                                    {day.tasks.map((task) => {
                                      const isCompleted = completedTasks.has(task.id);
                                      return (
                                        <div key={task.id} className="relative group">
                                          <div
                                            className={`w-full flex items-start gap-3 p-3 pr-12 rounded-xl border text-left transition-all duration-200 ${
                                              isCompleted 
                                                ? 'bg-primary/5 border-primary/20' 
                                                : 'bg-background border-border hover:border-primary/50'
                                            }`}
                                          >
                                            <button 
                                              onClick={() => toggleTask(task.id)}
                                              className="mt-0.5 shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary rounded-full transition-transform hover:scale-110 active:scale-95"
                                              aria-label={isCompleted ? "Mark as incomplete" : "Mark as complete"}
                                            >
                                              {isCompleted ? (
                                                <CheckCircle2 className="w-5 h-5 text-primary hover:text-primary/80 transition-colors" />
                                              ) : (
                                                <Circle className="w-5 h-5 text-muted-foreground hover:text-foreground transition-colors" />
                                              )}
                                            </button>
                                            <div className="flex flex-col text-left">
                                              <span className={`text-sm font-medium ${isCompleted ? 'text-muted-foreground line-through' : 'text-foreground'}`}>
                                                {task.text}
                                              </span>
                                              {task.description && (
                                                <span className={`text-xs mt-1.5 leading-relaxed ${isCompleted ? 'text-muted-foreground/50 line-through' : 'text-muted-foreground'}`}>
                                                  {task.description}
                                                </span>
                                              )}
                                            </div>
                                          </div>
                                          <button
                                            onClick={(e) => handleCopyTask(e, task)}
                                            className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity p-1.5 rounded-md text-muted-foreground hover:text-foreground hover:bg-secondary"
                                            title="Görevi Kopyala"
                                          >
                                            {copiedTaskId === task.id ? (
                                              <Check className="w-4 h-4 text-green-500" />
                                            ) : (
                                              <Copy className="w-4 h-4" />
                                            )}
                                          </button>
                                        </div>
                                      );
                                    })}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            </motion.div>
          </AnimatePresence>

        </div>
      </main>
    </div>
  );
}

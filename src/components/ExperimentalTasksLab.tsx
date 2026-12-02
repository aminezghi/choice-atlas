import React, { useState, useRef, useEffect } from 'react';
import { EXPERIMENTAL_TASKS, ExperimentalTaskSpec, TaskProbabilityType } from '../data/experimentalTasks';
import { BartEngine } from './tasks/BartEngine';
import { ClassicRiskEngines } from './tasks/ClassicRiskEngines';
import { FlaskConical, Table, Play, Filter, Sparkles, Info } from 'lucide-react';

export const ExperimentalTasksLab: React.FC = () => {
  const [selectedTaskId, setSelectedTaskId] = useState<string>('bart');
  const [probFilter, setProbFilter] = useState<'All' | TaskProbabilityType>('All');
  const [viewMode, setViewMode] = useState<'play' | 'matrix'>('play');
  const arenaScrollRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (arenaScrollRef.current) {
      arenaScrollRef.current.scrollTop = 0;
    }
  }, [selectedTaskId, viewMode]);

  const filteredTasks =
    probFilter === 'All'
      ? EXPERIMENTAL_TASKS
      : EXPERIMENTAL_TASKS.filter((t) => t.probabilityType === probFilter);

  const activeTask: ExperimentalTaskSpec =
    EXPERIMENTAL_TASKS.find((t) => t.id === selectedTaskId) || EXPERIMENTAL_TASKS[0];

  const getProbBadgeStyle = (type: TaskProbabilityType) => {
    switch (type) {
      case 'Ambiguous':
        return 'bg-amber/15 text-amber border-amber/30';
      case 'Explicit':
        return 'bg-teal/15 text-teal border-teal/30';
      case 'Mixed':
        return 'bg-brand/15 text-brand border-brand/30';
      case 'Certain':
        return 'bg-elevated text-ink border-strong';
    }
  };

  return (
    <div className="flex-1 min-h-0 flex flex-col md:flex-row md:h-full md:overflow-hidden w-full">
      {/* Left Independent Task Catalog */}
      <aside className="w-full md:w-72 xl:w-80 shrink-0 min-h-0 max-h-64 md:max-h-none md:h-full bg-surface border-b md:border-b-0 md:border-r border-hairline flex flex-col overflow-hidden transition-colors">
        <div className="p-4 border-b border-hairline shrink-0 space-y-3">
          <div className="flex items-center justify-between">
            <span className="text-xs font-mono uppercase tracking-wider text-brand font-bold flex items-center gap-1.5">
              <FlaskConical className="w-3.5 h-3.5" /> 13 Behavioral Tasks
            </span>
            <span className="text-[10px] font-mono text-muted">Playable Paradigms</span>
          </div>

          <div className="flex flex-wrap gap-1">
            {(['All', 'Ambiguous', 'Explicit', 'Mixed', 'Certain'] as const).map((f) => (
              <button
                key={f}
                onClick={() => setProbFilter(f)}
                className={`px-2 py-1 rounded-lg text-[10px] font-mono border transition-colors ${
                  probFilter === f
                    ? 'bg-brand text-white border-brand font-semibold'
                    : 'bg-canvas border-hairline text-secondary hover:text-ink'
                }`}
              >
                {f === 'All' ? `All (${EXPERIMENTAL_TASKS.length})` : f}
              </button>
            ))}
          </div>
        </div>

        <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-3 space-y-1.5">
          {filteredTasks.map((task) => {
            const isSelected = task.id === activeTask.id && viewMode === 'play';
            return (
              <button
                key={task.id}
                onClick={() => {
                  setSelectedTaskId(task.id);
                  setViewMode('play');
                }}
                className={`w-full text-left p-3 rounded-xl border transition-all space-y-1 ${
                  isSelected
                    ? 'bg-brand/10 border-brand/40 text-ink shadow-sm'
                    : 'bg-transparent border-transparent hover:bg-elevated text-secondary hover:text-ink'
                }`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span className={`text-xs font-semibold truncate ${isSelected ? 'text-brand' : 'text-ink'}`}>
                    {task.name}
                  </span>
                  <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded border shrink-0 ${getProbBadgeStyle(task.probabilityType)}`}>
                    {task.probabilityType}
                  </span>
                </div>
                <div className="text-[11px] text-muted line-clamp-1">{task.primaryConstruct}</div>
              </button>
            );
          })}
        </div>
      </aside>

      {/* Right Independent Interactive Task Arena */}
      <div
        ref={arenaScrollRef}
        className="flex-1 min-h-0 h-full overflow-y-auto overscroll-contain px-4 sm:px-8 py-6"
      >
        <div className="max-w-5xl mx-auto space-y-6 pb-16">
          {/* Top Mode Bar */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs font-mono text-secondary">
              <Filter className="w-3.5 h-3.5 text-brand" />
              <span>Experimental Risk & Temporal Elicitation Workbench</span>
            </div>

            <div className="flex items-center gap-1.5 bg-surface p-1 rounded-xl border border-hairline">
              <button
                onClick={() => setViewMode('play')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  viewMode === 'play' ? 'bg-brand text-white' : 'text-secondary hover:text-ink'
                }`}
              >
                <Play className="w-3.5 h-3.5" /> Play Interactive Task
              </button>
              <button
                onClick={() => setViewMode('matrix')}
                className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-mono font-semibold transition-colors ${
                  viewMode === 'matrix' ? 'bg-brand text-white' : 'text-secondary hover:text-ink'
                }`}
              >
                <Table className="w-3.5 h-3.5" /> Compare All 13 Paradigms
              </button>
            </div>
          </div>

          {viewMode === 'matrix' ? (
            <div className="card-surface p-6 space-y-4 overflow-hidden">
              <div>
                <h2 className="text-2xl font-display text-ink">Experimental Risk & Discounting Task Taxonomy</h2>
                <p className="text-xs sm:text-sm text-secondary mt-1">
                  Compare probability structure, cognitive constructs, and censoring mechanics across all 13 laboratory paradigms. Click any row to launch its interactive simulator.
                </p>
              </div>
              <div className="overflow-x-auto border border-hairline rounded-xl">
                <table className="w-full text-left text-xs border-collapse">
                  <thead className="bg-elevated border-b border-hairline font-mono text-[11px] uppercase text-secondary">
                    <tr>
                      <th className="p-3">Task (Acronym)</th>
                      <th className="p-3">Core Mechanics</th>
                      <th className="p-3">Probability</th>
                      <th className="p-3">Primary Construct</th>
                      <th className="p-3">Key Distinguishing Feature</th>
                      <th className="p-3 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-hairline bg-surface">
                    {EXPERIMENTAL_TASKS.map((t) => (
                      <tr key={t.id} className="hover:bg-canvas transition-colors align-top">
                        <td className="p-3 font-semibold text-ink whitespace-nowrap">
                          {t.name}
                          <div className="text-[10px] font-mono text-brand">{t.acronym}</div>
                        </td>
                        <td className="p-3 text-secondary min-w-[200px]">{t.mechanics}</td>
                        <td className="p-3 whitespace-nowrap">
                          <span className={`text-[10px] font-mono px-2 py-0.5 rounded border ${getProbBadgeStyle(t.probabilityType)}`}>
                            {t.probabilityType}
                          </span>
                        </td>
                        <td className="p-3 text-ink min-w-[160px]">{t.primaryConstruct}</td>
                        <td className="p-3 text-secondary min-w-[200px]">{t.distinguishingFeature}</td>
                        <td className="p-3 text-right whitespace-nowrap">
                          <button
                            onClick={() => {
                              setSelectedTaskId(t.id);
                              setViewMode('play');
                            }}
                            className="px-2.5 py-1 rounded-lg bg-brand/10 hover:bg-brand text-brand hover:text-white border border-brand/30 text-[11px] font-mono font-semibold transition-colors"
                          >
                            Launch
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          ) : (
            <>
              {/* Task Header Card */}
              <div className="card-surface p-6 space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-xs font-bold px-2.5 py-1 rounded-lg bg-brand/10 text-brand border border-brand/25">
                      {activeTask.acronym}
                    </span>
                    <span className={`text-xs font-mono px-2.5 py-1 rounded-lg border ${getProbBadgeStyle(activeTask.probabilityType)}`}>
                      Probability: {activeTask.probabilityType}
                    </span>
                  </div>
                  <span className="text-xs font-mono text-secondary bg-elevated px-2.5 py-1 rounded-lg border border-hairline">
                    Metric: {activeTask.keyMetric}
                  </span>
                </div>

                <div>
                  <h1 className="text-2xl sm:text-3xl font-display text-ink">{activeTask.name}</h1>
                  <p className="text-sm text-secondary mt-1.5 leading-relaxed">{activeTask.mechanics}</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs">
                  <div className="p-3.5 rounded-xl bg-canvas border border-hairline space-y-1">
                    <div className="font-mono uppercase text-[10px] text-secondary">Primary Construct Measured</div>
                    <div className="font-semibold text-ink">{activeTask.primaryConstruct}</div>
                    <div className="text-[11px] text-muted">{activeTask.probabilityDetail}</div>
                  </div>
                  <div className="p-3.5 rounded-xl bg-brand/5 border border-brand/25 space-y-1">
                    <div className="font-mono uppercase text-[10px] text-brand flex items-center gap-1">
                      <Sparkles className="w-3 h-3" /> Key Distinguishing Feature
                    </div>
                    <div className="text-ink leading-relaxed">{activeTask.distinguishingFeature}</div>
                  </div>
                </div>
              </div>

              {/* Playable Simulator Card */}
              <div className="card-surface p-6 space-y-4">
                {activeTask.engine === 'bart-family' && activeTask.bartVariant ? (
                  <BartEngine variant={activeTask.bartVariant} />
                ) : (
                  <ClassicRiskEngines engine={activeTask.engine as Exclude<typeof activeTask.engine, 'bart-family'>} />
                )}

                <div className="p-3.5 rounded-xl bg-elevated border border-hairline flex items-start gap-2.5 text-xs text-secondary">
                  <Info className="w-4 h-4 text-brand shrink-0 mt-0.5" />
                  <span>
                    <strong className="text-ink">Methodological Takeaway:</strong> Notice how{' '}
                    <span className="text-brand font-medium">{activeTask.acronym}</span> handles{' '}
                    {activeTask.probabilityType.toLowerCase()} probability ({activeTask.keyMetric}) — use the{' '}
                    <em>Compare All 13 Paradigms</em> button above to contrast censoring, learning, and affective vs. deliberative processing across tasks.
                  </span>
                </div>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
};

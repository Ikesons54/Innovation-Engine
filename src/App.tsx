import React, { useState } from 'react';
import { Header } from './components/Header';
import { NavigationSidebar } from './components/NavigationSidebar';
import { IdleStartView } from './components/IdleStartView';
import { CandidateScanner } from './components/CandidateScanner';
import { BlueprintViewer } from './components/BlueprintViewer';
import { GatekeeperSimulator } from './components/GatekeeperSimulator';
import { ReadinessGateView } from './components/ReadinessGateView';
import { ManualAndBriefViewer } from './components/ManualAndBriefViewer';
import { CustomIdeaWorkbench } from './components/CustomIdeaWorkbench';
import { BashScriptModal } from './components/BashScriptModal';
import { GitHubExportModal } from './components/GitHubExportModal';
import { CompanyFooter } from './components/CompanyFooter';
import { BrandIntroSplash } from './components/BrandIntroSplash';
import { groundedCandidates, initialSearchLog, initialReadinessGates, defaultFinalDecision } from './data/groundedData';
import { BlueprintSection } from './data/blueprintData';
import { CustomIdeaData, parsePromptToCustomIdea, generateCustomBlueprint } from './utils/engineGenerator';
import { RefreshCw } from 'lucide-react';

export default function App() {
  // Brand opening animation state
  const [showSplash, setShowSplash] = useState<boolean>(true);

  // Starts in un-started (blank) state as requested by user
  const [engineStarted, setEngineStarted] = useState<boolean>(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false);
  const [activeTab, setActiveTab] = useState<string>('scanner');

  const [candidates, setCandidates] = useState(groundedCandidates);
  const [selectedCandidateId, setSelectedCandidateId] = useState<string>('freight-invoice-audit');
  const [searchLog, setSearchLog] = useState(initialSearchLog);
  const [budgetSpent, setBudgetSpent] = useState<number>(0.0);
  const [budgetCapped] = useState<number>(10.0);
  const [agentCalls, setAgentCalls] = useState<number>(0);
  const [maxAgentCalls] = useState<number>(15);
  const [isScanning, setIsScanning] = useState<boolean>(false);
  const [isScriptModalOpen, setIsScriptModalOpen] = useState<boolean>(false);
  const [isExportModalOpen, setIsExportModalOpen] = useState<boolean>(false);
  const [scanMessage, setScanMessage] = useState<string | null>(null);

  // Default Custom Idea state (starts empty or initialized from prompt)
  const defaultFallbackIdea: CustomIdeaData = parsePromptToCustomIdea(
    'Automated Freight Invoice & Carrier Overcharge Recovery Engine',
    'Cross-Border Freight & 3PL Logistics'
  );

  const [customIdea, setCustomIdea] = useState<CustomIdeaData | null>(null);
  const [currentBlueprintSections, setCurrentBlueprintSections] = useState<BlueprintSection[]>(
    generateCustomBlueprint(defaultFallbackIdea)
  );
  const [exportIdeaData, setExportIdeaData] = useState<CustomIdeaData>(defaultFallbackIdea);

  const handleStartEngine = (customTopic?: string, categoryFilter?: string) => {
    setIsScanning(true);
    const hasCustomInput = customTopic && customTopic.trim().length > 0;

    const topicString = hasCustomInput ? customTopic.trim() : 'Automated Freight Invoice & Carrier Overcharge Recovery Engine';
    const parsedIdea = parsePromptToCustomIdea(topicString, categoryFilter);

    setScanMessage(
      hasCustomInput
        ? `Auditing prompt: "${topicString}" through 6-criterion rubric...`
        : categoryFilter
        ? `Scanning opportunities in ${categoryFilter}...`
        : 'Starting Innovation Engine: evaluating B2B willingness-to-pay and execution profiles...'
    );

    setTimeout(() => {
      setBudgetSpent(prev => Math.min(budgetCapped, prev + 1.85));
      setAgentCalls(prev => prev + 4);
      setSearchLog(prev => ({
        ...prev,
        searchDateTime: new Date().toISOString(),
        queriesExecuted: [`Audit inquiry: ${topicString}`, ...prev.queriesExecuted]
      }));

      // Auto-fill custom audit workbench with user's prompt!
      setCustomIdea(parsedIdea);
      setExportIdeaData(parsedIdea);
      setCurrentBlueprintSections(generateCustomBlueprint(parsedIdea));

      setIsScanning(false);
      setEngineStarted(true);

      // Route directly to custom audit workbench if custom topic was provided
      if (hasCustomInput) {
        setScanMessage(`Prompt parsed & auto-filled in Custom Idea Workbench: "${topicString}".`);
        setActiveTab('custom');
      } else {
        setScanMessage('Engine Active: Evidence cross-validated. 6-criterion rubric passed with Grade A WTP.');
        setActiveTab('scanner');
      }

      setTimeout(() => {
        setScanMessage(null);
      }, 5000);
    }, 1000);
  };

  const handleResetEngine = () => {
    setEngineStarted(false);
    setBudgetSpent(0.0);
    setAgentCalls(0);
    setCustomIdea(null);
    setActiveTab('scanner');
    setScanMessage('Innovation Engine returned to blank idle state. Awaiting new command.');
    setTimeout(() => setScanMessage(null), 3000);
  };

  // Called when user clicks "Lock & View 10-Section Blueprint" in CustomIdeaWorkbench
  const handleExecuteCustomBlueprint = (data: CustomIdeaData) => {
    const generatedSections = generateCustomBlueprint(data);
    setCurrentBlueprintSections(generatedSections);
    setExportIdeaData(data);
    setActiveTab('blueprint');
  };

  // Trigger GitHub export modal with current idea data
  const handleOpenGitHubExport = (data?: CustomIdeaData) => {
    if (data) {
      setExportIdeaData(data);
    } else if (customIdea) {
      setExportIdeaData(customIdea);
    } else {
      setExportIdeaData(defaultFallbackIdea);
    }
    setIsExportModalOpen(true);
  };

  return (
    <div className="min-h-screen bg-stone-100 text-stone-900 flex flex-col font-sans antialiased selection:bg-amber-200 selection:text-amber-950">
      {/* Brand Opening Intro Animation (3D Wireframe Disassembly) */}
      {showSplash && (
        <BrandIntroSplash
          onComplete={() => setShowSplash(false)}
          appName="INNOVATION ENGINE"
          version="v5.1.4"
        />
      )}

      {/* Responsive Navigation Sidebar Drawer */}
      <NavigationSidebar
        isOpen={isSidebarOpen}
        onClose={() => setIsSidebarOpen(false)}
        activeTab={activeTab}
        setActiveTab={(tab) => {
          setActiveTab(tab);
        }}
        engineStarted={engineStarted}
        onStartEngine={() => handleStartEngine()}
        onResetEngine={handleResetEngine}
        budgetSpent={budgetSpent}
        budgetCapped={budgetCapped}
        agentCalls={agentCalls}
        maxAgentCalls={maxAgentCalls}
        isScanning={isScanning}
      />

      {/* Top Header & Navigation */}
      <Header
        onStartEngine={() => handleStartEngine()}
        onResetEngine={handleResetEngine}
        onWatchIntro={() => setShowSplash(true)}
        onOpenGitHubExport={() => handleOpenGitHubExport()}
        engineStarted={engineStarted}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        onToggleSidebar={() => setIsSidebarOpen(prev => !prev)}
        budgetSpent={budgetSpent}
        budgetCapped={budgetCapped}
        agentCalls={agentCalls}
        maxAgentCalls={maxAgentCalls}
        isScanning={isScanning}
      />

      {/* Temporary Notification Banner */}
      {scanMessage && (
        <div className="bg-stone-900 text-amber-300 px-4 py-2 text-xs border-b border-stone-800 flex items-center justify-between font-mono animate-fadeIn">
          <div className="max-w-7xl mx-auto flex items-center gap-2">
            <RefreshCw className="w-3.5 h-3.5 text-amber-400 shrink-0" />
            <span>{scanMessage}</span>
          </div>
        </div>
      )}

      {/* Main Content Body */}
      <main className="flex-1 max-w-7xl w-full mx-auto p-4 md:p-6">
        {/* If engine hasn't started yet and user is on scanner/blueprint/gatekeeper/readiness, show Idle Blank State */}
        {!engineStarted && (activeTab === 'scanner' || activeTab === 'blueprint' || activeTab === 'gatekeeper' || activeTab === 'readiness') ? (
          <IdleStartView
            onStart={(customTopic, category) => handleStartEngine(customTopic, category)}
            isScanning={isScanning}
            onWatchIntro={() => setShowSplash(true)}
          />
        ) : (
          <>
            {activeTab === 'scanner' && (
              <CandidateScanner
                candidates={candidates}
                selectedCandidateId={selectedCandidateId}
                onSelectCandidate={setSelectedCandidateId}
                searchLog={searchLog}
              />
            )}

            {activeTab === 'blueprint' && (
              <BlueprintViewer
                sections={currentBlueprintSections}
                onOpenScriptModal={() => setIsScriptModalOpen(true)}
                onOpenGitHubExport={() => handleOpenGitHubExport(exportIdeaData)}
              />
            )}

            {activeTab === 'gatekeeper' && (
              <GatekeeperSimulator />
            )}

            {activeTab === 'readiness' && (
              <ReadinessGateView
                initialGates={initialReadinessGates}
                defaultDecision={defaultFinalDecision}
              />
            )}
          </>
        )}

        {/* These tabs can be browsed anytime */}
        {activeTab === 'manuals' && (
          <ManualAndBriefViewer />
        )}

        {activeTab === 'custom' && (
          <CustomIdeaWorkbench
            initialData={customIdea}
            onExecuteBlueprint={handleExecuteCustomBlueprint}
            onOpenGitHubExport={handleOpenGitHubExport}
          />
        )}
      </main>

      {/* FWXplus Company Footer (© Copyright 2026 FWXplus) */}
      <CompanyFooter />

      {/* Bash Script Modal for Section 8 */}
      <BashScriptModal
        isOpen={isScriptModalOpen}
        onClose={() => setIsScriptModalOpen(false)}
      />

      {/* GitHub Repository Export Modal */}
      <GitHubExportModal
        isOpen={isExportModalOpen}
        onClose={() => setIsExportModalOpen(false)}
        ideaData={exportIdeaData}
      />
    </div>
  );
}

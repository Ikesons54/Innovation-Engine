import React, { useState } from 'react';
import JSZip from 'jszip';
import { CustomIdeaData, generateGitHubRepoFiles } from '../utils/engineGenerator';
import {
  Github,
  Download,
  Copy,
  Check,
  X,
  FileCode,
  Terminal,
  FolderGit2,
  CheckCircle2,
  Layers,
  ShieldCheck,
  ExternalLink,
  Code2
} from 'lucide-react';

interface GitHubExportModalProps {
  isOpen: boolean;
  onClose: () => void;
  ideaData: CustomIdeaData;
}

export const GitHubExportModal: React.FC<GitHubExportModalProps> = ({
  isOpen,
  onClose,
  ideaData
}) => {
  const defaultSlug = ideaData.title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '') || 'b2b-engine-app';

  const [repoName, setRepoName] = useState(`fwxplus/${defaultSlug}`);
  const [selectedStack, setSelectedStack] = useState<'vite-react' | 'nextjs' | 'node-api'>('vite-react');
  const [activeFile, setActiveFile] = useState<string>('PLAN.md');
  const [copiedFile, setCopiedFile] = useState(false);
  const [copiedGitCmds, setCopiedGitCmds] = useState(false);
  const [isZipping, setIsZipping] = useState(false);
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  if (!isOpen) return null;

  const repoFiles = generateGitHubRepoFiles(ideaData, repoName, selectedStack);
  const fileKeys = Object.keys(repoFiles);

  const gitCommands = `# 1. Initialize local git repository
git init
git add .
git commit -m "feat: initial production blueprint from Frameworks x+ Innovation Engine"
git branch -M main

# 2. Create remote on GitHub & push (using GitHub CLI)
gh repo create ${repoName.split('/').pop() || 'my-app'} --public --source=. --push

# Or add an existing remote manually:
# git remote add origin https://github.com/${repoName}.git
# git push -u origin main`;

  const handleCopyFile = () => {
    const content = repoFiles[activeFile as keyof typeof repoFiles] || '';
    navigator.clipboard.writeText(content);
    setCopiedFile(true);
    setTimeout(() => setCopiedFile(false), 2000);
  };

  const handleCopyGitCmds = () => {
    navigator.clipboard.writeText(gitCommands);
    setCopiedGitCmds(true);
    setTimeout(() => setCopiedGitCmds(false), 2000);
  };

  const handleDownloadZip = async () => {
    setIsZipping(true);
    try {
      const zip = new JSZip();

      // Add all generated repo files
      Object.entries(repoFiles).forEach(([fileName, content]) => {
        zip.file(fileName, content);
      });

      // Add starter src/App.tsx
      const starterApp = `import React from 'react';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-900 text-stone-100 flex flex-col items-center justify-center p-6">
      <div className="max-w-xl text-center space-y-4">
        <div className="inline-block px-3 py-1 bg-cyan-500/10 text-cyan-400 font-mono text-xs rounded-full border border-cyan-500/30">
          Frameworks x+ Architecture
        </div>
        <h1 className="text-3xl font-black text-white">
          ${ideaData.title}
        </h1>
        <p className="text-stone-400 text-sm">
          ${ideaData.problemStatement}
        </p>
        <div className="p-4 bg-stone-950 rounded-xl border border-stone-800 text-left font-mono text-xs text-stone-300">
          <p className="text-amber-400 font-bold mb-1">Target Buyer: ${ideaData.economicBuyer}</p>
          <p>WTP Grade: Grade ${ideaData.wtpGrade}</p>
        </div>
      </div>
    </div>
  );
}
`;
      zip.file('src/App.tsx', starterApp);
      zip.file('.gitignore', 'node_modules\ndist\n.env\n.DS_Store\ncoverage\n');

      const blob = await zip.generateAsync({ type: 'blob' });
      const downloadUrl = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = downloadUrl;
      link.download = `${repoName.split('/').pop() || 'blueprint-repo'}.zip`;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(downloadUrl);

      setDownloadSuccess(true);
      setTimeout(() => setDownloadSuccess(false), 3000);
    } catch (err) {
      console.error('Failed to create ZIP', err);
    } finally {
      setIsZipping(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-stone-950/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-6 overflow-y-auto">
      <div className="bg-stone-900 border border-stone-800 rounded-2xl shadow-2xl w-full max-w-4xl max-h-[92vh] flex flex-col overflow-hidden text-stone-100 animate-fadeIn">
        {/* Modal Header */}
        <div className="px-6 py-4 border-b border-stone-800 flex items-center justify-between bg-stone-950/80">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center text-cyan-400">
              <Github className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black text-base text-white">
                  Export to GitHub Repository
                </h3>
                <span className="text-[10px] font-mono uppercase px-2 py-0.5 rounded-full bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Ready to Push
                </span>
              </div>
              <p className="text-xs text-stone-400">
                Complete production repo bundle including PLAN.md, AGENTS.md, and CI/CD test gates.
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-stone-400 hover:text-white hover:bg-stone-800 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Configuration Bar */}
        <div className="px-6 py-3 bg-stone-950/40 border-b border-stone-800 grid sm:grid-cols-2 gap-4 text-xs font-mono">
          <div>
            <label className="block text-stone-400 text-[11px] mb-1">
              Target Repository Name:
            </label>
            <div className="relative flex items-center">
              <span className="absolute left-3 text-stone-500 select-none">
                github.com/
              </span>
              <input
                type="text"
                value={repoName}
                onChange={(e) => setRepoName(e.target.value)}
                className="w-full pl-26 pr-3 py-1.5 bg-stone-950 text-cyan-300 rounded-lg border border-stone-700 text-xs focus:border-cyan-400 focus:outline-hidden"
              />
            </div>
          </div>

          <div>
            <label className="block text-stone-400 text-[11px] mb-1">
              Architecture Template Stack:
            </label>
            <select
              value={selectedStack}
              onChange={(e) => setSelectedStack(e.target.value as any)}
              className="w-full px-3 py-1.5 bg-stone-950 text-stone-200 rounded-lg border border-stone-700 text-xs focus:border-cyan-400 focus:outline-hidden"
            >
              <option value="vite-react">Vite + React 19 + TypeScript + Tailwind (Recommended)</option>
              <option value="nextjs">Next.js 14 App Router + Tailwind</option>
              <option value="node-api">Node.js / Express Microservice API</option>
            </select>
          </div>
        </div>

        {/* Body: File Explorer & Code Preview */}
        <div className="flex-1 overflow-hidden grid md:grid-cols-12 min-h-[360px]">
          {/* File Explorer Sidebar */}
          <div className="md:col-span-4 border-r border-stone-800 bg-stone-950/60 p-3 space-y-1.5 overflow-y-auto">
            <div className="text-[10px] font-mono text-stone-500 uppercase tracking-wider px-2 py-1">
              Generated Repository Structure
            </div>

            {fileKeys.map((file) => {
              const isSelected = activeFile === file;
              return (
                <button
                  key={file}
                  onClick={() => setActiveFile(file)}
                  className={`w-full text-left px-3 py-2 rounded-lg text-xs font-mono flex items-center justify-between transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-cyan-500/15 text-cyan-300 font-bold border border-cyan-500/30'
                      : 'text-stone-400 hover:text-stone-200 hover:bg-stone-900'
                  }`}
                >
                  <div className="flex items-center gap-2 truncate">
                    <FileCode className={`w-3.5 h-3.5 ${isSelected ? 'text-cyan-400' : 'text-stone-500'}`} />
                    <span className="truncate">{file}</span>
                  </div>
                  {file === 'PLAN.md' && (
                    <span className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 rounded">
                      Brief
                    </span>
                  )}
                  {file === 'AGENTS.md' && (
                    <span className="text-[9px] bg-emerald-500/20 text-emerald-300 px-1.5 rounded">
                      Manual
                    </span>
                  )}
                </button>
              );
            })}

            <div className="pt-3 mt-2 border-t border-stone-800 px-2 space-y-2">
              <div className="text-[11px] font-mono text-stone-400 flex items-center gap-1.5">
                <Terminal className="w-3.5 h-3.5 text-cyan-400" />
                <span>Git Push Quickstart:</span>
              </div>
              <button
                onClick={handleCopyGitCmds}
                className="w-full px-2.5 py-1.5 bg-stone-900 hover:bg-stone-800 border border-stone-700 rounded-lg text-[11px] font-mono text-stone-300 flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{copiedGitCmds ? 'Copied Git Script!' : 'Copy Git Commands'}</span>
                {copiedGitCmds ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              </button>
            </div>
          </div>

          {/* File Content Preview */}
          <div className="md:col-span-8 flex flex-col bg-stone-950 overflow-hidden">
            <div className="px-4 py-2 border-b border-stone-800 bg-stone-900/50 flex items-center justify-between text-xs font-mono">
              <span className="text-cyan-400 font-bold flex items-center gap-1.5">
                <Code2 className="w-3.5 h-3.5" />
                <span>{activeFile}</span>
              </span>
              <button
                onClick={handleCopyFile}
                className="flex items-center gap-1 text-[11px] text-stone-400 hover:text-white px-2 py-1 rounded bg-stone-800/80 hover:bg-stone-700 transition-colors cursor-pointer"
              >
                {copiedFile ? <Check className="w-3 h-3 text-emerald-400" /> : <Copy className="w-3 h-3" />}
                <span>{copiedFile ? 'Copied' : 'Copy File'}</span>
              </button>
            </div>

            <div className="flex-1 p-4 overflow-auto font-mono text-xs text-stone-300 leading-relaxed whitespace-pre-wrap select-text">
              {repoFiles[activeFile as keyof typeof repoFiles] || '// File is empty'}
            </div>
          </div>
        </div>

        {/* Modal Footer: Action Buttons */}
        <div className="px-6 py-4 border-t border-stone-800 bg-stone-950/80 flex flex-col sm:flex-row items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-stone-400">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Clean repository bundle: Zero hardcoded secrets, 100% CI/CD test governed.</span>
          </div>

          <div className="flex items-center gap-2 w-full sm:w-auto">
            <button
              onClick={onClose}
              className="px-4 py-2 bg-stone-800 hover:bg-stone-700 text-stone-300 text-xs font-semibold rounded-xl transition-colors cursor-pointer"
            >
              Close
            </button>

            <button
              onClick={handleDownloadZip}
              disabled={isZipping}
              className="flex-1 sm:flex-none flex items-center justify-center gap-2 px-5 py-2 bg-gradient-to-r from-cyan-500 to-cyan-600 hover:from-cyan-400 hover:to-cyan-500 text-stone-950 text-xs font-black rounded-xl shadow-lg transition-all cursor-pointer disabled:opacity-50"
            >
              {isZipping ? (
                <>
                  <span className="w-3.5 h-3.5 border-2 border-stone-950 border-t-transparent rounded-full animate-spin"></span>
                  <span>Generating ZIP...</span>
                </>
              ) : downloadSuccess ? (
                <>
                  <CheckCircle2 className="w-4 h-4 text-stone-950" />
                  <span>ZIP Downloaded!</span>
                </>
              ) : (
                <>
                  <Download className="w-4 h-4" />
                  <span>Download Complete Repo (.ZIP)</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

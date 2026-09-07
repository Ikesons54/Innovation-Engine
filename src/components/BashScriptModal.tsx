import React, { useState } from 'react';
import { X, Copy, Check, Terminal, Shield } from 'lucide-react';

interface BashScriptModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const BashScriptModal: React.FC<BashScriptModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const scriptContent = `#!/usr/bin/env bash
# ==============================================================================
# Pragmatic Multi-Agent Engineering Workspace Generation Script
# Anti-Hype Sandboxed Architecture: /context (read-only) & /scratch (volatile)
# ==============================================================================
set -euo pipefail

echo "Initializing sandboxed multi-agent repository..."

# 1. Initialize core application directories
mkdir -p app/src/core
mkdir -p app/src/db/migrations
mkdir -p app/src/api/routes
mkdir -p app/src/api/webhooks
mkdir -p app/src/client

# 2. Initialize hardened .skills/ runtime containers
mkdir -p .skills/phytosanitary_validator/tests
mkdir -p .skills/kephis_xml_builder/tests
mkdir -p .skills/offline_sync_manager/tests

# 3. Create context, scratch, and test suites
mkdir -p context/specs context/kephis_standards
mkdir -p scratch/validation scratch/inspections scratch/quarantine
mkdir -p tests/unit tests/integration tests/e2e

# 4. Initialize repository boundary and governance files
touch AGENTS.md design.md Makefile README.md SECURITY.md .env.example .gitignore

# 5. Populate initial skill manifests
touch .skills/phytosanitary_validator/skill.yaml
touch .skills/kephis_xml_builder/skill.yaml

# 6. ENFORCE STRICT PERSISTENT CONTEXT PERMISSIONS
# Rule 2 / Section 2: /context is strictly read-only for all agents
chmod -R a-w context
# /scratch is writable only by the local process and purged after jobs
chmod 700 scratch

echo "✓ Engineering workspace generated."
echo "✓ Security perimeter locked: /context (read-only), /scratch (private volatile)."
`;

  const handleCopy = () => {
    navigator.clipboard.writeText(scriptContent);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs">
      <div className="bg-stone-900 border border-stone-800 rounded-xl max-w-3xl w-full shadow-2xl text-stone-100 overflow-hidden">
        <div className="flex items-center justify-between px-5 py-3.5 border-b border-stone-800 bg-stone-950">
          <div className="flex items-center gap-2">
            <Terminal className="w-4 h-4 text-amber-400" />
            <h3 className="text-sm font-bold text-white font-mono">
              setup_workspace.sh (Section 8 Automated Bash Script)
            </h3>
          </div>
          <button
            onClick={onClose}
            className="p-1 text-stone-400 hover:text-white rounded hover:bg-stone-800"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3 rounded bg-amber-950/50 border border-amber-800/60 text-xs text-amber-200 flex items-center gap-2">
            <Shield className="w-4 h-4 text-amber-400 shrink-0" />
            <span>
              <strong>Sandboxing Enforcement:</strong> This script configures <code className="text-amber-300 font-mono">chmod -R a-w context</code> to block agent overwrites and <code className="text-amber-300 font-mono">chmod 700 scratch</code> for machine memory safety.
            </span>
          </div>

          <div className="relative">
            <pre className="p-4 bg-stone-950 text-stone-200 rounded-lg text-xs font-mono overflow-x-auto max-h-96 leading-relaxed border border-stone-800">
              <code>{scriptContent}</code>
            </pre>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-stone-400 font-mono">
              Lines: 36 | Shell: bash | Target: Linux/macOS
            </span>
            <button
              onClick={handleCopy}
              className="flex items-center gap-1.5 px-4 py-2 bg-amber-500 hover:bg-amber-400 text-stone-950 font-bold text-xs rounded shadow-sm"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied to Clipboard!' : 'Copy Shell Script'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

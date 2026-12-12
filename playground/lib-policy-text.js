// Browser-side copy of the permission descriptions shown in the approval screen.
const TEXT = {
  secrets: 'Use the credentials you configure, without ever reading them',
  storage: 'Keep its own small local data',
  notify: 'Show notifications',
  'sessions:read': 'See the names and status of your sessions, not their content',
  'tasks:read': 'Read tasks of the project where it is active',
  'tasks:write': 'Create and update tasks of the project where it is active',
  'prompt:propose': 'Propose a prompt that you review before it is sent',
  'agents:propose': 'Propose starting an agent, which you confirm',
  'git:read': 'Read branch, changed files, commits and diff of a repository you pick on its page',
  'workspace:write': 'Write text files in the docs/ folder of that repository. You confirm every file',
  'ai:generate': 'Run a prompt on your own Claude, with no tools and no file access. You see and confirm every prompt',
  'ai:benchmark': 'Measure how fast your AI models answer. PromptOps writes the prompt and the plugin gets numbers only. You confirm every run',
  'session:buttons': 'Add up to two buttons to the toolbar of each agent terminal. Anything it sends to an agent follows your confirmation setting',
  'composer:read': 'Read the text you are writing in the session composer when you press its button',
  'sessions:questions': 'See the questions your agents are asking you and their options, not the rest of the conversation',
};
// Provider ids a manifest can list under `providers`. Same list as lib/policy.mjs.
export const PROVIDER_NAMES = {
  'claude-code-cli': 'Claude Code', codex: 'Codex', 'gemini-cli': 'Gemini', antigravity: 'Antigravity', copilot: 'GitHub Copilot',
  cursor: 'Cursor', grok: 'Grok', hermes: 'Hermes', zai: 'Z.AI', kimi: 'Kimi', opencode: 'Opencode',
};
export const describePermission = (p) => (p.startsWith('net:') ? `Connect to ${p.slice(4)} over HTTPS` : TEXT[p] ?? p);

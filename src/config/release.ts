/**
 * CENTRALIZED RELEASE METADATA
 * ----------------------------
 * Automation-ready single source of truth for version, release date, SHA-256 checksum,
 * system requirements, and GitHub Releases (`itachi-ai-releases`) distribution.
 *
 * IMPORTANT FOR CLOUDFLARE PAGES FREE HOSTING:
 * - Cloudflare Pages has a strict 25 MiB per-asset limit.
 * - NEVER copy the 92 MB `ItachiAI-Setup.exe` into `public/` or `dist/`.
 * - Always distribute the installer through GitHub Releases (`itachi-ai-releases`)
 *   and configure `githubOwner` (or `directAssetUrl`) below.
 */
export interface ReleaseMetadata {
  version: string;
  tagName: string;
  releaseTitle: string;
  releaseDateIso: string;
  releaseDateDisplay: string;
  buildTimestampUtc: string;
  installerFileName: string;
  installerSizeLabel: string;
  installedSizeLabel: string;
  sha256: string;
  releaseRepoName: string;
  /**
   * OWNER CONFIGURATION REQUIRED:
   * Set `githubOwner` to your GitHub username/org owning `itachi-ai-releases`
   * (e.g., 'your-github-handle') OR set `directAssetUrl` to the verified release asset URL.
   * Leave empty until verified so the site never displays a fabricated link.
   */
  githubOwner: string;
  directAssetUrl: string;
  isCodeSigned: boolean;
  runtimeNotes: string[];
  systemRequirements: {
    label: string;
    requirement: string;
    detail: string;
  }[];
  installSteps: {
    step: number;
    title: string;
    description: string;
  }[];
  updateNotes: string[];
}

export const RELEASE_METADATA: ReleaseMetadata = {
  version: '0.9.4',
  tagName: 'v0.9.4',
  releaseTitle: 'Personal Intelligence Suite',
  releaseDateIso: '2026-12-25',
  releaseDateDisplay: 'December 25, 2026',
  buildTimestampUtc: '2026-12-25T15:17:24.3790793Z',
  installerFileName: 'ItachiAI-Setup.exe',
  installerSizeLabel: '92 MB',
  installedSizeLabel: '212 MB',
  sha256: '00a909aed8f4adfad09a9f43619ad08c5e75ef34488a3bb6edf082a11bbb6fd1',
  releaseRepoName: 'itachi-ai-releases',
  githubOwner: 'kira123122',
  directAssetUrl: '',
  isCodeSigned: false,
  runtimeNotes: [
    'Self-contained Windows x64 installer (.NET 10 runtime bundled; no separate .NET install required).',
    'No administrator privileges required — installs to %LOCALAPPDATA%\\Programs\\ITACHI.',
    'Offline local AI models and offline speech recognition require an NVIDIA GPU and the Microsoft Visual C++ x64 redistributable.',
    'FFmpeg is optional and not bundled (needed only for silence-cutting and subtitle workflows).',
  ],
  systemRequirements: [
    {
      label: 'Operating System',
      requirement: '64-bit Windows 11 or Windows 10 (v2004 / Build 19041+)',
      detail: 'Designed and tested primarily on Windows 11 x64; Windows 10 v2004+ is supported by the codebase.',
    },
    {
      label: 'Storage Space',
      requirement: '~300 MB free disk space',
      detail: '92 MB installer download; 212 MB installed footprint excluding optional offline AI models.',
    },
    {
      label: 'AI Provider',
      requirement: 'Own AI API key or local NVIDIA GPU',
      detail: 'Supports Google Gemini (including Gemini Live voice), OpenAI, Anthropic, OpenRouter, Groq, Ollama/LM Studio, or local GPU models.',
    },
    {
      label: 'Permissions',
      requirement: 'Standard Windows User Account',
      detail: 'No administrator elevation needed for installation, updates, or normal operation.',
    },
  ],
  installSteps: [
    {
      step: 1,
      title: 'Download from Official GitHub Releases',
      description:
        'Download ItachiAI-Setup.exe (92 MB) from the official itachi-ai-releases repository once published.',
    },
    {
      step: 2,
      title: 'Verify SHA-256 Checksum',
      description:
        'Run Get-FileHash in PowerShell and confirm it matches 00a909aed8f4adfad09a9f43619ad08c5e75ef34488a3bb6edf082a11bbb6fd1.',
    },
    {
      step: 3,
      title: 'Approve Windows SmartScreen (If Unsigned)',
      description:
        'If Windows Defender SmartScreen displays "Windows protected your PC" on an unsigned build, verify the SHA-256 hash first, then select More info -> Run anyway.',
    },
    {
      step: 4,
      title: 'Complete First Launch Wizard',
      description:
        'Enter your Google Gemini (or preferred AI) key encrypted locally via Windows DPAPI, then enter your commercial ITACHI AI license key to activate this PC.',
    },
  ],
  updateNotes: [
    'ITACHI AI checks for updates using Ed25519-signed update manifests and verifies the downloaded installer SHA-256 before launching /S /RUN.',
    'You can also run a newer ItachiAI-Setup.exe directly over an existing installation to upgrade binaries in %LOCALAPPDATA%\\Programs\\ITACHI.',
    'Upgrading or uninstalling preserves your customer folder (%LOCALAPPDATA%\\Itachi\\) — including DPAPI-encrypted API keys, signed license lease, device identity, Recall index, and local memory — unless you explicitly choose to delete all data.',
  ],
};

export interface ResolvedReleaseLinks {
  isConfigured: boolean;
  repoUrl: string | null;
  releaseTagUrl: string | null;
  installerDownloadUrl: string | null;
  checksumFileUrl: string | null;
  expectedTemplateUrl: string;
}

export function getReleaseLinks(): ResolvedReleaseLinks {
  const owner = RELEASE_METADATA.githubOwner.trim();
  const direct = RELEASE_METADATA.directAssetUrl.trim();
  const repoTemplate = `https://github.com/<GITHUB_OWNER>/${RELEASE_METADATA.releaseRepoName}`;
  const expectedTemplateUrl = `${repoTemplate}/releases/download/${RELEASE_METADATA.tagName}/${RELEASE_METADATA.installerFileName}`;

  if (direct.length > 0) {
    const repoUrl = owner ? `https://github.com/${owner}/${RELEASE_METADATA.releaseRepoName}` : null;
    const releaseTagUrl = repoUrl
      ? `${repoUrl}/releases/tag/${RELEASE_METADATA.tagName}`
      : null;
    return {
      isConfigured: true,
      repoUrl,
      releaseTagUrl,
      installerDownloadUrl: direct,
      checksumFileUrl: releaseTagUrl ? `${repoUrl}/releases/download/${RELEASE_METADATA.tagName}/SHA256.txt` : null,
      expectedTemplateUrl,
    };
  }

  if (owner.length > 0) {
    const repoUrl = `https://github.com/${owner}/${RELEASE_METADATA.releaseRepoName}`;
    const releaseTagUrl = `${repoUrl}/releases/tag/${RELEASE_METADATA.tagName}`;
    const installerDownloadUrl = `${repoUrl}/releases/download/${RELEASE_METADATA.tagName}/${RELEASE_METADATA.installerFileName}`;
    const checksumFileUrl = `${repoUrl}/releases/download/${RELEASE_METADATA.tagName}/SHA256.txt`;
    return {
      isConfigured: true,
      repoUrl,
      releaseTagUrl,
      installerDownloadUrl,
      checksumFileUrl,
      expectedTemplateUrl,
    };
  }

  return {
    isConfigured: false,
    repoUrl: null,
    releaseTagUrl: null,
    installerDownloadUrl: null,
    checksumFileUrl: null,
    expectedTemplateUrl,
  };
}

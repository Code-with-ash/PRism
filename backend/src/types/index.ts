export enum Severity {
    CRITICAL = 'critical',
    HIGH = 'high',
    MEDIUM = 'medium',
    LOW = 'low'
}

export enum AgentStatus {
    PENDING = 'pending',
    RUNNING = 'running',
    COMPLETED = 'completed',
    FAILED = 'failed'
}

export interface Finding {
    id: string
    severity: Severity
    category: string        // e.g. "SQL Injection", "Missing Test", "Code Duplication"
    title: string
    description: string
    file: string            // which file the issue was found in
    line?: number           // line number if applicable
    suggestion: string      // what the agent recommends to fix it
    agentSource: string     // which agent found this: "security", "quality" etc
}

export interface PRismState {
    // ---- inputs (set once at the start) ----
    prUrl: string
    repoOwner: string
    repoName: string
    prNumber: number
    diff: string            // raw PR diff fetched from GitHub
    files: string[]         // list of changed files

    // ---- agent results ----
    contextFindings: Finding[]
    securityFindings: Finding[]
    qualityFindings: Finding[]
    testFindings: Finding[]
    reflectionFindings: Finding[]   // reflection agent's validated findings

    // ---- agent statuses ----
    contextStatus: AgentStatus
    securityStatus: AgentStatus
    qualityStatus: AgentStatus
    testStatus: AgentStatus

    // ---- output ----
    finalReview: string     // markdown string posted as GitHub PR comment
    reviewPosted: boolean
    error?: string
}

export interface PRReview {
    id: string
    prUrl: string
    repoOwner: string
    repoName: string
    prNumber: number
    findings: Finding[]
    finalReview: string
    totalIssues: number
    criticalCount: number
    highCount: number
    mediumCount: number
    lowCount: number
    createdAt: Date
}
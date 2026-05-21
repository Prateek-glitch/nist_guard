export type Deficiency = {
  id: string
  control: string
  title: string
  description: string
  severity: "critical" | "high" | "medium" | "low"
  status: "unresolved" | "validation" | "compliant"
  scanId: string
  function: "Identify" | "Protect" | "Detect" | "Respond" | "Recover" | "Govern"
}

export type Scan = {
  id: string
  filename: string
  totalScore: number
  maturityTier: 1 | 2 | 3 | 4
  deficiencies: number
  controls: number
  createdAt: string
}

export type Policy = {
  id: string
  deficiencyId: string
  title: string
  control: string
  engine: "gemini" | "llama3-local"
  preview: string
  content: string
  createdAt: string
}

export const scans: Scan[] = [
  {
    id: "scn_01",
    filename: "prod-cluster-east-2025-11-12.csv",
    totalScore: 87.4,
    maturityTier: 4,
    deficiencies: 3,
    controls: 108,
    createdAt: "2025-11-12T09:14:00Z",
  },
  {
    id: "scn_02",
    filename: "edge-nodes-emea-2025-11-08.csv",
    totalScore: 71.2,
    maturityTier: 3,
    deficiencies: 9,
    controls: 108,
    createdAt: "2025-11-08T14:22:00Z",
  },
  {
    id: "scn_03",
    filename: "core-network-2025-11-01.csv",
    totalScore: 58.9,
    maturityTier: 2,
    deficiencies: 17,
    controls: 108,
    createdAt: "2025-11-01T08:02:00Z",
  },
  {
    id: "scn_04",
    filename: "iot-fleet-2025-10-24.csv",
    totalScore: 42.6,
    maturityTier: 1,
    deficiencies: 28,
    controls: 108,
    createdAt: "2025-10-24T18:45:00Z",
  },
  {
    id: "scn_05",
    filename: "developer-vpn-2025-10-18.csv",
    totalScore: 79.1,
    maturityTier: 3,
    deficiencies: 6,
    controls: 108,
    createdAt: "2025-10-18T11:10:00Z",
  },
  {
    id: "scn_06",
    filename: "k8s-staging-2025-10-09.csv",
    totalScore: 92.7,
    maturityTier: 4,
    deficiencies: 2,
    controls: 108,
    createdAt: "2025-10-09T07:33:00Z",
  },
]

export const deficiencies: Deficiency[] = [
  {
    id: "def_01",
    control: "PR.AC-01",
    title: "Stale privileged credentials detected",
    description:
      "12 service accounts have credentials older than 365 days without rotation. Violates identity lifecycle requirements.",
    severity: "critical",
    status: "unresolved",
    scanId: "scn_01",
    function: "Protect",
  },
  {
    id: "def_02",
    control: "DE.CM-04",
    title: "EDR coverage gap on edge fleet",
    description:
      "47 endpoints missing endpoint detection telemetry. Continuous monitoring incomplete for the EMEA edge region.",
    severity: "high",
    status: "unresolved",
    scanId: "scn_02",
    function: "Detect",
  },
  {
    id: "def_03",
    control: "ID.AM-03",
    title: "Asset inventory drift",
    description:
      "Discovered 23 unmanaged assets on the core VLAN that are not present in the CMDB. Inventory accuracy below 95%.",
    severity: "high",
    status: "unresolved",
    scanId: "scn_03",
    function: "Identify",
  },
  {
    id: "def_04",
    control: "RS.CO-02",
    title: "Incident notification SLA breach",
    description:
      "Mean time-to-notify for P1 incidents trailing 48 minutes against the 30-minute internal SLA.",
    severity: "medium",
    status: "validation",
    scanId: "scn_01",
    function: "Respond",
  },
  {
    id: "def_05",
    control: "PR.DS-01",
    title: "Unencrypted backup volumes",
    description:
      "3 nightly backup volumes are written without AES-256 envelope encryption. Data-at-rest control failed.",
    severity: "critical",
    status: "validation",
    scanId: "scn_03",
    function: "Protect",
  },
  {
    id: "def_06",
    control: "RC.RP-01",
    title: "Recovery plan untested",
    description:
      "DR runbook last exercised 412 days ago. Tabletop validation overdue for the payments tier.",
    severity: "medium",
    status: "validation",
    scanId: "scn_04",
    function: "Recover",
  },
  {
    id: "def_07",
    control: "GV.PO-01",
    title: "Policy ratification complete",
    description:
      "Information security policy v4.2 ratified by the steering committee and disseminated to all business units.",
    severity: "low",
    status: "compliant",
    scanId: "scn_06",
    function: "Govern",
  },
  {
    id: "def_08",
    control: "DE.AE-02",
    title: "SIEM correlation rules tuned",
    description:
      "Detection rule set rebaselined; false-positive rate below 4% across the last 30 days of telemetry.",
    severity: "low",
    status: "compliant",
    scanId: "scn_06",
    function: "Detect",
  },
]

export const policies: Policy[] = [
  {
    id: "pol_01",
    deficiencyId: "def_07",
    control: "GV.PO-01",
    title: "Information Security Governance Policy",
    engine: "gemini",
    preview: "Establishes the governance authority, scope, and review cadence for the enterprise InfoSec program...",
    createdAt: "2025-11-10T10:30:00Z",
    content: `# Information Security Governance Policy

**Control:** NIST CSF 2.0 — GV.PO-01
**Engine:** Cloud AI (Gemini)
**Status:** Ratified

## 1. Purpose

This policy establishes the governance authority, scope, and review cadence for the enterprise Information Security program, in alignment with NIST CSF 2.0 control **GV.PO-01**.

## 2. Scope

Applies to all employees, contractors, third parties, and systems that process, store, or transmit organizational data.

## 3. Policy Statements

- The Information Security Steering Committee shall ratify this policy at least annually.
- All material changes shall be socialized within ten (10) business days.
- Exception requests shall be tracked in the GRC system of record with an explicit expiry.

## 4. Roles & Responsibilities

| Role | Responsibility |
| --- | --- |
| CISO | Owns the policy lifecycle |
| Steering Committee | Ratifies policy and exceptions |
| Business Unit Leads | Disseminate and enforce |

## 5. Enforcement

Non-compliance may result in disciplinary action up to and including termination, in accordance with HR policy.`,
  },
  {
    id: "pol_02",
    deficiencyId: "def_08",
    control: "DE.AE-02",
    title: "SIEM Detection Tuning Standard",
    engine: "llama3-local",
    preview: "Defines the rebaselining cadence and false-positive thresholds for correlation rules...",
    createdAt: "2025-11-04T16:12:00Z",
    content: `# SIEM Detection Tuning Standard

**Control:** NIST CSF 2.0 — DE.AE-02
**Engine:** Air-Gapped AI (Local Llama 3)

## 1. Objective

Maintain a high-signal SIEM detection rule set with a sustained false-positive rate below five percent (5%).

## 2. Tuning Cadence

- Detection engineers shall review all P1/P2 rules monthly.
- Rebaseline shall occur quarterly using the prior 90 days of telemetry.

## 3. Acceptance Criteria

- Mean time-to-triage below 8 minutes for P1 alerts.
- Coverage of MITRE ATT&CK tactics TA0001-TA0011 above 80%.

## 4. Approval

This standard is air-gap-generated and reviewed by the Detection Engineering lead before promotion to production.`,
  },
  {
    id: "pol_03",
    deficiencyId: "def_05",
    control: "PR.DS-01",
    title: "Data-At-Rest Encryption Policy (Draft)",
    engine: "gemini",
    preview: "Mandates AES-256 envelope encryption for all production storage volumes and backups...",
    createdAt: "2025-11-02T08:45:00Z",
    content: `# Data-At-Rest Encryption Policy

**Control:** NIST CSF 2.0 — PR.DS-01
**Engine:** Cloud AI (Gemini)
**Status:** Draft — pending validation

## 1. Requirement

All production storage volumes, snapshots, and backup artifacts **shall** be encrypted using AES-256 envelope encryption with keys managed in the enterprise KMS.

## 2. Scope of Enforcement

- Block storage (EBS, persistent disks)
- Object storage (S3, GCS, Azure Blob)
- Database engines (RDS, Cloud SQL)
- Backup tiers (warm and cold)

## 3. Verification

Compliance shall be evidenced by quarterly KMS attestation and configuration drift reports from the GRC platform.`,
  },
]

export const driftSeries = [
  { date: "Wk 1", score: 62 },
  { date: "Wk 2", score: 64 },
  { date: "Wk 3", score: 61 },
  { date: "Wk 4", score: 68 },
  { date: "Wk 5", score: 72 },
  { date: "Wk 6", score: 70 },
  { date: "Wk 7", score: 76 },
  { date: "Wk 8", score: 79 },
  { date: "Wk 9", score: 81 },
  { date: "Wk 10", score: 84 },
  { date: "Wk 11", score: 83 },
  { date: "Wk 12", score: 87 },
]

export const radarFunctions = [
  { function: "Govern", score: 88 },
  { function: "Identify", score: 74 },
  { function: "Protect", score: 69 },
  { function: "Detect", score: 81 },
  { function: "Respond", score: 64 },
  { function: "Recover", score: 58 },
]

export function maturityLabel(tier: 1 | 2 | 3 | 4) {
  return ["Partial", "Risk Informed", "Repeatable", "Adaptive"][tier - 1]
}

export type LabThread = {
  slug: string;
  eyebrow: string;
  status: string;
  title: string;
  fit: string;
  plainProblem: string;
  analogy: string;
  algorithm: string[];
  pseudocode: string[];
  flow: string[];
  code: string[];
  outcome: string;
  workHref?: string;
  links?: {
    label: string;
    href: string;
  }[];
};

export const labThreads: LabThread[] = [
  {
    slug: "role-aware-maintenance-lanes",
    eyebrow: "Tool logic / TechSync Ops",
    status: "Work-backed",
    title: "Role-aware maintenance lanes",
    fit: "Different people need different views of the same operational truth.",
    plainProblem:
      "Maintenance work gets messy when everybody sees the same giant pile. A manager, a client, a vendor, and a read-only viewer do not need the same controls. They need the same work translated into their lane.",
    analogy:
      "Think of it like the front desk of a building. The resident asks for help, the coordinator routes the request, the vendor sees only the assigned job, and the owner sees status without walking behind the desk.",
    algorithm: [
      "Start with the signed-in user.",
      "Read the user's role.",
      "Load only the work that role is allowed to see.",
      "Translate the same work order into that role's language.",
      "Show the next action for that lane.",
      "Hide controls that would let the wrong person change the wrong thing.",
    ],
    pseudocode: [
      "when user opens workspace",
      "  role = user.role",
      "  visibleWork = loadWorkFor(role)",
      "  views = buildViewsFor(role, visibleWork)",
      "  nextAction = chooseNextAction(role, visibleWork)",
      "  show workspace with views, queue, and nextAction",
      "  hide actions outside role boundary",
    ],
    flow: [
      "User opens tool",
      "Identify role",
      "Load allowed work",
      "Build lane",
      "Choose next action",
      "Render workspace",
    ],
    code: [
      "const lane = lanes[user.role];",
      "const work = loadVisibleWork(lane.scope);",
      "const nextAction = pickNextAction(work, lane.rules);",
      "return <Workspace lane={lane} work={work} action={nextAction} />;",
    ],
    outcome:
      "The product starts selling the idea that clarity is not one dashboard for everyone. Clarity is the right amount of information for the person holding the next step.",
    workHref: "/work/techsync-ops",
  },
  {
    slug: "m3ldsync-reconciliation",
    eyebrow: "Lab POC / m3ldSync",
    status: "POC",
    title: "CSV reconciliation as an operations memory tool",
    fit: "Messy exports become triage lanes instead of another spreadsheet burden.",
    plainProblem:
      "Remote operators inherit exports, spreadsheets, screenshots, and status lists that were never designed to agree with each other. The hard part is not opening a CSV. It is finding what changed, what needs triage, and what deserves a human decision before the next handoff.",
    analogy:
      "Think of it like matching receipts after a long shift. The point is not the paper. The point is spotting the missing line, the duplicate charge, and the item that needs someone to say what happens next.",
    algorithm: [
      "Load two operational lists.",
      "Normalize the fields that should describe the same work.",
      "Compare records by stable identifiers and useful fallbacks.",
      "Sort differences into matched, missing, changed, and needs-review lanes.",
      "Turn each difference into a triage card instead of a hidden spreadsheet row.",
      "Export or carry forward the decisions so the next operator can continue.",
    ],
    pseudocode: [
      "when operator imports files",
      "  leftRows = normalize(firstFile)",
      "  rightRows = normalize(secondFile)",
      "  matches = reconcile(leftRows, rightRows)",
      "  cards = buildTriageCards(matches)",
      "  show lanes by status and risk",
      "  save decisions for the next pass",
    ],
    flow: [
      "Import CSVs",
      "Normalize fields",
      "Match records",
      "Find changes",
      "Triage cards",
      "Export decisions",
    ],
    code: [
      "const left = normalizeRows(sourceA);",
      "const right = normalizeRows(sourceB);",
      "const diff = reconcileByKey(left, right);",
      "return buildKanbanLanes(diff, decisions);",
    ],
    outcome:
      "m3ldSync stays in Lab because the product question is still being tested: can reconciliation feel like operational triage instead of spreadsheet punishment?",
    links: [
      {
        label: "Source",
        href: "https://github.com/hypnoticdata777/m3ldSync",
      },
      {
        label: "Portfolio assets",
        href: "https://github.com/hypnoticdata777/m3ldSync/tree/main/docs/portfolio",
      },
    ],
  },
  {
    slug: "vendorradar-memory",
    eyebrow: "In design / VendorRadar",
    status: "Designing",
    title: "Vendor memory instead of a vendor list",
    fit: "Vendor decisions need recent context, not just contact information.",
    plainProblem:
      "A vendor list can say who exists, but operations need to remember what happened the last time work was trusted to that vendor: scope, quote behavior, response time, proof quality, approvals, blockers, and whether the handoff stayed clean.",
    analogy:
      "Think of it like caller ID with a memory. A name and phone number help you call someone. The useful part is knowing what usually happens after they answer.",
    algorithm: [
      "Start with a vendor and a completed work history.",
      "Group jobs by category, property context, urgency, and outcome.",
      "Capture quote, proof, invoice, communication, and closeout signals.",
      "Score reliability by recent evidence instead of reputation alone.",
      "Surface warnings, strengths, and context before the next assignment.",
      "Keep the record scoped so trust is earned, current, and explainable.",
    ],
    pseudocode: [
      "when assigning work",
      "  vendor = loadVendorProfile(id)",
      "  history = loadRecentWork(vendor)",
      "  signals = summarizeReliability(history)",
      "  risks = findOpenPatterns(signals)",
      "  show vendor memory before assignment",
      "  log new outcome after closeout",
    ],
    flow: [
      "Vendor profile",
      "Work history",
      "Reliability signals",
      "Risk context",
      "Assignment decision",
      "New memory",
    ],
    code: [
      "const history = loadVendorHistory(vendorId);",
      "const signals = scoreReliability(history);",
      "const context = explainVendorFit(signals, workOrder);",
      "return <VendorMemory vendor={vendor} context={context} />;",
    ],
    outcome:
      "VendorRadar stays in Lab until the signal model is sharper. The idea is not to rank people casually; it is to make vendor trust specific, current, and backed by work history.",
  },
  {
    slug: "journal-lab-work-system",
    eyebrow: "Site logic / h777 portfolio",
    status: "System",
    title: "Journal to Lab to Work",
    fit: "Ideas need a place to mature before they become public case studies.",
    plainProblem:
      "The site can easily become a pile of smart notes, screenshots, code logs, and half-finished ideas. The system needs to tell visitors where each thing belongs.",
    analogy:
      "Think of it like a workshop with three tables. Journal is the notebook, Lab is the bench where the model is tested, and Work is the display table for the tools that can stand on their own.",
    algorithm: [
      "Capture the idea as a problem.",
      "Turn it into an algorithm, pseudocode, or flowchart.",
      "Build a small version or write the build note.",
      "Use Lab while the logic is still being tested.",
      "Move the public screenshots and polished product story into Work.",
      "Let the next real-world question become the next problem.",
    ],
    pseudocode: [
      "for each new idea",
      "  write the problem in plain language",
      "  describe the algorithm",
      "  sketch pseudocode or a flowchart",
      "  build the smallest useful version",
      "  if it is still being tested, keep it in Lab",
      "  if it can explain itself, promote it to Work",
    ],
    flow: [
      "Problem",
      "Algorithm",
      "Pseudocode",
      "Code",
      "Lab",
      "Work",
      "Next problem",
    ],
    code: [
      "const shelf = idea.isPolished ? 'work' : 'lab';",
      "const links = connectJournalLabAndWork(idea);",
      "return publish({ shelf, problem, algorithm, links });",
    ],
    outcome:
      "The website becomes part portfolio, part thinking system. A visitor can see the story, the logic, and the built thing without guessing how they connect.",
    workHref: "/work",
  },
];

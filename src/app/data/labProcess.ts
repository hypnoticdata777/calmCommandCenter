export type ProcessExample = {
  title: string
  situation: string
  takeaway: string
}

export type LabProcessStep = {
  slug: string
  label: string
  detail: string
  title: string
  intro: string
  audiencePromise: string
  examples: ProcessExample[]
  masteryPrompts: string[]
  proofToCollect: string[]
}

export const labProcessSteps: LabProcessStep[] = [
  {
    slug: "problem",
    label: "Problem",
    detail: "Something keeps repeating, breaking, hiding, or taking too much memory.",
    title: "Name the operational problem before naming the software.",
    intro:
      "A useful system starts with a repeated pressure, not a feature list. This page is for showing where the work breaks, who feels the break, and what it costs when nobody changes the pattern.",
    audiencePromise:
      "Readers should leave able to recognize the problem in their own work and understand why it deserves a system rather than another reminder.",
    examples: [
      {
        title: "Maintenance updates live in five places",
        situation:
          "A coordinator rebuilds the status of one repair from calls, texts, photos, a portal, and memory.",
        takeaway:
          "The problem is not missing software. It is a broken handoff with no shared source of truth.",
      },
      {
        title: "A new operator cannot see the invisible work",
        situation:
          "Responsibilities are learned only after something is missed, delayed, or escalated.",
        takeaway:
          "The system must expose recurring work before failure becomes the teacher.",
      },
    ],
    masteryPrompts: [
      "Who experiences the problem first, and who pays for it later?",
      "What repeats often enough to deserve a system?",
      "What evidence would prove the current process is failing?",
      "Can the problem be stated without mentioning a product or feature?",
    ],
    proofToCollect: [
      "A real sequence of events",
      "The people and handoffs involved",
      "Time, risk, or rework created",
      "The current workaround",
    ],
  },
  {
    slug: "algorithm",
    label: "Algorithm",
    detail: "Turn the messy situation into repeatable steps and decisions.",
    title: "Turn judgment and handoffs into repeatable decisions.",
    intro:
      "An algorithm is the operating logic beneath the interface. It explains what happens first, what information changes the path, and how the system chooses the next useful action.",
    audiencePromise:
      "Readers should be able to follow the decision logic without knowing the programming language or seeing the final interface.",
    examples: [
      {
        title: "Choose the next maintenance action",
        situation:
          "The system evaluates urgency, access, assignment, approval, and proof state.",
        takeaway:
          "The next action comes from visible conditions instead of whoever remembers to follow up.",
      },
      {
        title: "Route work by role",
        situation:
          "The same work order is translated for an administrator, technician, client, and vendor.",
        takeaway:
          "One operational truth can support different actions without exposing every internal detail.",
      },
    ],
    masteryPrompts: [
      "What inputs does the decision actually need?",
      "Which rules are universal and which depend on context?",
      "Where must a human override the system?",
      "What happens when information is missing or contradictory?",
    ],
    proofToCollect: [
      "Inputs and expected outputs",
      "Decision rules and exceptions",
      "A failure or edge case",
      "A before-and-after walkthrough",
    ],
  },
  {
    slug: "pseudocode",
    label: "Pseudocode",
    detail: "Write the logic in plain words before polishing the interface.",
    title: "Write the logic clearly enough to challenge it.",
    intro:
      "Pseudocode sits between an operational explanation and implementation. It makes assumptions visible before syntax, frameworks, and interface polish distract from the reasoning.",
    audiencePromise:
      "Readers should see how plain-language operating rules become structured instructions a builder can test.",
    examples: [
      {
        title: "Closeout readiness",
        situation:
          "A work order can close only when final cost, required proof, and the responsible person are recorded.",
        takeaway:
          "Plain conditional statements expose missing rules before they become hidden bugs.",
      },
      {
        title: "CSV reconciliation",
        situation:
          "Two exports are normalized, matched, compared, and separated into review lanes.",
        takeaway:
          "Pseudocode makes the transformation understandable before implementation details take over.",
      },
    ],
    masteryPrompts: [
      "Could an operator correct the logic without reading code?",
      "Are vague verbs such as manage, handle, or process hiding decisions?",
      "What should happen when no rule matches?",
      "Which lines represent policy rather than technical necessity?",
    ],
    proofToCollect: [
      "A plain-language rule set",
      "Happy-path pseudocode",
      "At least two edge cases",
      "Notes from someone who challenged the logic",
    ],
  },
  {
    slug: "flowchart",
    label: "Flowchart",
    detail: "Show where the work starts, where it branches, and where it lands.",
    title: "Make the path, branches, and dead ends visible.",
    intro:
      "A flowchart reveals sequence and ownership at a glance. It is especially useful when a process moves across roles, waits for outside information, or can return to an earlier state.",
    audiencePromise:
      "Readers should understand where work begins, where it can stall, and who is responsible for moving it forward.",
    examples: [
      {
        title: "Repair request to verified closeout",
        situation:
          "A request moves through triage, access, assignment, work, proof, review, and closeout.",
        takeaway:
          "The chart exposes waiting states and loops that a simple status list usually hides.",
      },
      {
        title: "Idea to public case study",
        situation:
          "An observation becomes a Journal note, a Lab test, and eventually a Work case study.",
        takeaway:
          "A maturity path prevents unfinished experiments and polished work from competing on the same shelf.",
      },
    ],
    masteryPrompts: [
      "Where does work wait without an owner?",
      "Which branch creates the most rework?",
      "Can every ending state be explained?",
      "What information must travel across each handoff?",
    ],
    proofToCollect: [
      "A current-state flow",
      "A proposed flow",
      "Named owners at handoffs",
      "Known loops, blockers, and terminal states",
    ],
  },
  {
    slug: "code",
    label: "Code",
    detail: "Build the smallest useful version and let it expose the next problem.",
    title: "Build the smallest proof that can answer a real question.",
    intro:
      "Code belongs in the Lab when it tests a system assumption. The goal is not volume. The goal is a small, inspectable build that proves or disproves the logic and creates better questions.",
    audiencePromise:
      "Readers should see what was tested, what the code established, and what remains uncertain without mistaking a prototype for production software.",
    examples: [
      {
        title: "Role-scoped work queue",
        situation:
          "A small implementation filters work and actions by the signed-in user’s role.",
        takeaway:
          "The proof tests whether one data model can support distinct operating lanes.",
      },
      {
        title: "Reconciliation prototype",
        situation:
          "A local script compares normalized rows and produces matched, changed, missing, and review groups.",
        takeaway:
          "The build validates the decision model before a larger application is justified.",
      },
    ],
    masteryPrompts: [
      "What exact assumption is this code testing?",
      "What is intentionally fake, deferred, or simplified?",
      "How will failure be observed rather than hidden?",
      "What result would justify the next level of investment?",
    ],
    proofToCollect: [
      "A focused repository or code excerpt",
      "Test input and output",
      "Known limitations",
      "The next question exposed by the build",
    ],
  },
  {
    slug: "work",
    label: "Work",
    detail: "When the tool can explain itself visually, it becomes a case study.",
    title: "Show the system operating, not just the interface existing.",
    intro:
      "Work is where a tested idea earns a clearer public story. The case study should connect the original pressure to the operating logic, the product surface, the evidence, and the honest boundary of what is unfinished.",
    audiencePromise:
      "Readers should understand what changed for the user, why the design makes sense, and how the visible product is connected to real operational experience.",
    examples: [
      {
        title: "PM Ops Map",
        situation:
          "A browser app makes departments, recurring tasks, ownership, and launch readiness visible to a new property operation.",
        takeaway:
          "The case study shows how invisible operational work becomes a practical starting map.",
      },
      {
        title: "TechSync Ops",
        situation:
          "A staged command center gives each maintenance participant a role-appropriate lane and next action.",
        takeaway:
          "Screenshots and hosted proof connect the handoff problem to the product’s operating model.",
      },
    ],
    masteryPrompts: [
      "Can the case study be understood before reading every paragraph?",
      "Does each screenshot prove a specific product claim?",
      "Are prototype, staging, and production boundaries explicit?",
      "What did the build teach that changed the original idea?",
    ],
    proofToCollect: [
      "A working link or recorded walkthrough",
      "Screenshots with explanatory captions",
      "Decisions and tradeoffs",
      "Results, limitations, and next steps",
    ],
  },
]

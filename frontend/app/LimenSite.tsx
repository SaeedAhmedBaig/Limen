"use client";

import { FormEvent, ReactNode, useEffect, useRef, useState } from "react";
import {
  ArcElement,
  BarElement,
  CategoryScale,
  Chart as ChartJS,
  Filler,
  LinearScale,
  LineElement,
  PointElement,
  Tooltip,
  type ChartOptions,
} from "chart.js";
import { Activity, ArrowRight, ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { Bar, Doughnut, Line } from "react-chartjs-2";

ChartJS.register(ArcElement, BarElement, CategoryScale, Filler, LinearScale, LineElement, PointElement, Tooltip);

type Product = {
  key: string;
  name: string;
  title: string;
  description: string;
  audience: string;
  tier: string;
};

type ContentSection = { heading: string; body: string };
type Route = "home" | "product" | "product-detail" | "solutions" | "industry-detail" | "resources" | "resource-detail" | "company" | "about" | "team" | "careers" | "pricing" | "contact";

function LimenMarkPaths() {
  return (
    <>
      <path d="M0 0V12.5V61.5V68V74H25V62.0503L12 62V12H62V62H49V74H74V61.5702V12.4392V0H0Z" fill="currentColor" />
      <path d="M46 62H28V74H46V62Z" fill="#0054D1" />
    </>
  );
}

function LimenMark() {
  return (
    <svg viewBox="0 0 74 74" aria-hidden="true" focusable="false">
      <LimenMarkPaths />
    </svg>
  );
}

function LimenLogo() {
  return (
    <svg viewBox="0 0 340 74" aria-hidden="true" focusable="false">
      <path d="M86.4502 12.4404H93.8602V55.1804H116.12V61.5604H86.4502V12.4404Z" fill="currentColor" />
      <path d="M145.5 61.5604H138.09V12.4404H145.5V61.5604Z" fill="currentColor" />
      <path d="M178.801 12.4404L194.441 50.6304H195.021L210.661 12.4404H219.661V61.5604H212.611V26.0104H212.151L197.661 61.4904H191.811L177.321 25.9904H176.861V61.5604H169.811V12.4404H178.811H178.801Z" fill="currentColor" />
      <path d="M245.2 12.4404H276V18.8204H252.61V33.7904H274.39V40.1504H252.61V55.1904H276.28V61.5704H245.19V12.4504L245.2 12.4404Z" fill="currentColor" />
      <path d="M339.1 61.5604H332.29L307.32 25.5304H306.86V61.5604H299.45V12.4404H306.31L331.31 48.5204H331.77V12.4404H339.11V61.5604H339.1Z" fill="currentColor" />
      <LimenMarkPaths />
    </svg>
  );
}

const products: Product[] = [
  {
    key: "view",
    name: "Limen View",
    title: "Visibility for day-to-day operations",
    description: "Shipment tracking, event streams, and exception management in one clear view.",
    audience: "Operations managers and logistics coordinators",
    tier: "Core",
  },
  {
    key: "insight",
    name: "Limen Insight",
    title: "Analytics for performance improvement",
    description: "Lane analysis, carrier scorecards, exception frequency, and root-cause investigation.",
    audience: "Supply-chain analysts and improvement teams",
    tier: "Standard",
  },
  {
    key: "predict",
    name: "Limen Predict",
    title: "Forecasting with context",
    description: "Anomaly detection and recommended actions, each accompanied by its rationale.",
    audience: "Planners, dispatchers, and exception managers",
    tier: "Advanced",
  },
  {
    key: "connect",
    name: "Limen Connect",
    title: "A platform for integrations",
    description: "APIs, webhooks, SDKs, and pre-built connectors for the systems you already use.",
    audience: "Client engineering teams and systems integrators",
    tier: "Core",
  },
  {
    key: "command",
    name: "Limen Command",
    title: "A shared operational picture",
    description: "A configurable control view for shipments, network nodes, alerts, and workflows.",
    audience: "Supply-chain directors and control-tower teams",
    tier: "Core",
  },
];

const faqs = [
  ["Does Limen replace our existing systems?", "No. Limen is designed to connect the systems already used across your network, including ERP, WMS, TMS, and partner feeds."],
  ["What happens when an event is missing?", "A missing update should remain visible as a data gap. Limen keeps source and timestamp context available for review."],
  ["How are forecasts used?", "Forecasts are presented with their supporting inputs and uncertainty. Teams remain responsible for operational decisions."],
  ["Can we connect only selected partners first?", "The integration scope can be discussed around the sources, workflows, and regions that matter to your team."],
  ["How is pricing scoped?", "Pricing discussions account for connected systems, shipment activity, selected capabilities, implementation scope, and support needs."],
  ["What does Limen do with shipment data?", "Data handling, access, and retention requirements should be agreed during solution design and documented for the deployment."],
];

const productDetailCopy: Record<string, { overview: string; sections: ContentSection[]; capabilities: string[]; workflow: ContentSection[] }> = {
  view: {
    overview: "Limen View brings shipment milestones, current status, and exceptions into one operational workspace. Teams can trace updates to their source and see what needs attention.",
    sections: [
      { heading: "A shared shipment timeline", body: "Bring events from carriers, facilities, and internal systems into a consistent sequence. Preserve timestamps and source context so teams can understand what changed." },
      { heading: "An exception queue with context", body: "Group late, missing, or conflicting events for review. Keep the affected shipment, latest update, and source visible together." },
    ],
    capabilities: ["Shipment timelines", "Exception review", "Source-level event history"],
    workflow: [
      { heading: "Bring records together", body: "Connect shipment identifiers and movement updates from internal systems, carriers, and facilities. Keep the original source and reported time attached to each event." },
      { heading: "Follow movement", body: "Review planned milestones alongside received updates. A shared timeline helps teams distinguish the latest confirmed event from an expected next step." },
      { heading: "Investigate exceptions", body: "Surface missing, late, or conflicting milestones for review. Teams can see the shipment, event history, and source context before choosing a response." },
    ],
  },
  insight: {
    overview: "Limen Insight helps teams examine operational patterns across lanes, carriers, and handoffs. Comparisons stay tied to the events and definitions behind them.",
    sections: [
      { heading: "Compare like with like", body: "Use consistent event definitions to review service patterns across routes, partners, or time periods." },
      { heading: "Investigate the cause", body: "Move from a performance signal to the shipment events behind it. Keep analysis explainable and ready for operational review." },
    ],
    capabilities: ["Lane and carrier comparisons", "Exception frequency", "Traceable analysis"],
    workflow: [
      { heading: "Choose a useful comparison", body: "Select lanes, partners, facilities, or time periods that share a meaningful operating context before comparing their event histories." },
      { heading: "Review the definition", body: "Confirm how milestones, dwell intervals, and exceptions are defined. A comparison is only useful when each source maps to the same stated criteria." },
      { heading: "Trace the signal", body: "Move from an aggregate pattern to contributing shipments and handoffs, then share findings with the teams who own the process." },
    ],
  },
  predict: {
    overview: "Limen Predict uses available movement signals to estimate what may happen next. Forecasts include their supporting context so teams can decide when to act.",
    sections: [
      { heading: "Forecast with visible inputs", body: "Combine current milestone data with historical patterns where available. Make missing or stale inputs visible rather than hiding uncertainty." },
      { heading: "Keep people in control", body: "Present the reason behind a recommendation and leave operational decisions with the teams accountable for the shipment." },
    ],
    capabilities: ["Arrival estimates", "Anomaly signals", "Contextual recommendations"],
    workflow: [
      { heading: "Check input quality", body: "Review the freshness and coverage of recent milestones before using an estimate. Missing or stale updates can change how a forecast should be interpreted." },
      { heading: "Read the forecast in context", body: "Compare the estimate with the planned route and the events already received. Keep the inputs and uncertainty visible instead of treating a prediction as a commitment." },
      { heading: "Confirm the next step", body: "Use a signal to prioritize human review or a defined workflow. Record the decision and its supporting event context for later follow-up." },
    ],
  },
  connect: {
    overview: "Limen Connect links the systems already used across a supply network. Integrations are designed to preserve source identity while aligning events to a shared model.",
    sections: [
      { heading: "Connect existing systems", body: "Bring together ERP, WMS, TMS, carrier, and partner feeds through APIs, webhooks, EDI, or agreed file exchange." },
      { heading: "Normalize without hiding origin", body: "Map incoming events to a common structure while retaining the original source, timestamp, and identifiers for review." },
    ],
    capabilities: ["APIs and webhooks", "Event normalization", "Source and timestamp traceability"],
    workflow: [
      { heading: "Map systems and owners", body: "Document endpoints, file exchanges, identifiers, data owners, and update cadence. Agree on access and operational responsibilities before building a connection." },
      { heading: "Align event meaning", body: "Map source fields and partner-specific milestones to a shared event model. Preserve original values and timestamps where transformations are applied." },
      { heading: "Validate and monitor", body: "Test representative records, review gaps and duplicates with source owners, then monitor delivery freshness and integration errors after rollout." },
    ],
  },
  command: {
    overview: "Limen Command presents a configurable operating view across shipments, network nodes, alerts, and workflows. Teams can focus on the information relevant to their role.",
    sections: [
      { heading: "One operating picture", body: "Bring shipment events and network context into views organized around operational responsibilities." },
      { heading: "Move from signal to response", body: "Use alerts and workflow handoffs to coordinate review. Keep the event and its source attached to the action." },
    ],
    capabilities: ["Role-based views", "Network and shipment alerts", "Event-linked workflows"],
    workflow: [
      { heading: "Organize by responsibility", body: "Group shipment, lane, and node information around the roles that need to review it. Keep definitions and filters clear so teams share the same context." },
      { heading: "Route a signal", body: "Direct selected alerts to an agreed team or queue with the affected shipment and event history attached." },
      { heading: "Keep a review trail", body: "Record status changes and handoffs alongside their source events. Teams can see what was reported, what was reviewed, and what remains open." },
    ],
  },
};

const solutionCards = [
  { slug: "cold-chain", title: "Cold chain and life sciences", summary: "Connect temperature events, handling milestones, and shipment status across sensitive movements.", tag: "View + Predict", image: "photo-1586528116311-ad8dd3c8310d", sections: [{ heading: "Keep the chain of events intact", body: "Bring carrier, facility, and sensor events together so teams can review what happened at each handoff and when." }, { heading: "Route exceptions to the right team", body: "Make gaps, delays, and temperature alerts visible with the shipment context needed for a timely review." }], capabilities: ["Shipment and handling milestones", "Temperature-event context", "Exception routing"] },
  { slug: "customs-border", title: "Customs and border operations", summary: "Bring border milestones, documentation status, and cross-region handoffs into view.", tag: "Insight", image: "photo-1578575437130-527eed3abbec", sections: [{ heading: "See the border handoff", body: "Connect customs and transport milestones with the movement before and after the crossing." }, { heading: "Review dwell with context", body: "Compare border events across shipments while keeping the source and timing of each update visible." }], capabilities: ["Border milestone tracking", "Dwell-time review", "Cross-region event history"] },
  { slug: "port-rail", title: "Ports and rail networks", summary: "Track movements through terminals, yards, and transfer points where schedules can change.", tag: "Predict", image: "photo-1558494949-ef010cbdcc31", sections: [{ heading: "Connect the transfer points", body: "Bring port, rail, and inland events into a shared timeline to understand where movement is paused or changing." }, { heading: "Assess downstream impact", body: "Link a disruption signal to affected shipments and the next planned handoff." }], capabilities: ["Terminal and rail events", "Shipment impact review", "Alternative-plan context"] },
  { slug: "warehouse-operations", title: "Warehouse operations", summary: "Relate facility activity to shipments, appointments, and the partners moving freight.", tag: "Command", image: "photo-1553413077-190dd305871c", sections: [{ heading: "Link facility and shipment activity", body: "Combine warehouse milestones with transport events to give teams a clearer view of arrivals, holds, and releases." }, { heading: "Coordinate the next action", body: "Keep operational alerts connected to the shipment and the team responsible for follow-up." }], capabilities: ["Facility milestones", "Appointment and shipment context", "Team alerts"] },
  { slug: "systems-integration", title: "Systems integration", summary: "Connect ERP, WMS, TMS, carrier, and partner feeds without replacing the systems of record.", tag: "Connect", image: "photo-1586528116311-ad8dd3c8310d", sections: [{ heading: "Start with the current stack", body: "Map the systems, identifiers, and event formats already in use before selecting an integration path." }, { heading: "Normalize and preserve source", body: "Align shared fields and event meanings while retaining original values for traceability." }], capabilities: ["API, webhook, and EDI pathways", "Shared event model", "Integration monitoring"] },
  { slug: "network-performance", title: "Network performance", summary: "Review patterns across routes, partners, and handoffs using consistent event definitions.", tag: "Insight", image: "photo-1578575437130-527eed3abbec", sections: [{ heading: "Establish a common definition", body: "Use consistent milestone and exception definitions so comparisons are meaningful across the network." }, { heading: "Investigate the underlying events", body: "Move from an aggregate view to the shipments and handoffs that contributed to a signal." }], capabilities: ["Lane and partner comparisons", "Exception analysis", "Source-linked reporting"] },
];

const resourceCards = [
  { slug: "landed-cost-at-the-border", type: "Briefing", title: "Reading landed-cost exposure at the border", summary: "A framework for connecting border events, dwell, and cost review.", image: "photo-1494412574643-ff11b0a5c1c3", sections: [{ heading: "Start with the event chain", body: "Border-related cost is easier to investigate when arrival, release, transfer, and departure milestones can be reviewed in sequence." }, { heading: "Keep charges tied to context", body: "Relate cost records to the shipment, facility, and event that prompted review. Preserve the source of each update." }, { heading: "Use the view to ask better questions", body: "Separate confirmed charges from estimates and identify where a missing event or document needs follow-up." }] },
  { slug: "exception-automation", type: "Whitepaper", title: "Automation in exception handling: what to automate, what to confirm", summary: "A decision guide for automating repeatable work while keeping people in control.", image: "photo-1558494949-ef010cbdcc31", sections: [{ heading: "Automate the repeatable steps", body: "Routing, deduplication, and notification can often follow explicit rules when the inputs are reliable." }, { heading: "Keep judgment visible", body: "High-impact decisions should expose their evidence, uncertainty, and escalation path to an accountable person." }, { heading: "Measure the process, not just the model", body: "Review data quality, false alerts, resolution time, and human overrides before expanding automation." }] },
  { slug: "shipment-emissions-data", type: "Guide", title: "A practical guide to shipment-level emissions data", summary: "Understand the inputs and assumptions behind a shipment emissions estimate.", image: "photo-1578575437130-527eed3abbec", sections: [{ heading: "Collect the movement inputs", body: "Capture mode, distance, shipment weight, and the stages included in the calculation." }, { heading: "Document assumptions", body: "Make factors, missing data, allocation choices, and calculation versions available for review." }, { heading: "Compare consistently", body: "Use the same boundaries and methodology when comparing shipments, routes, or reporting periods." }] },
  { slug: "routing-variation", type: "Analysis", title: "How to reason about routing and transit-time variation", summary: "Separate route changes, operating conditions, and data gaps when reviewing delay.", image: "photo-1586528116311-ad8dd3c8310d", sections: [{ heading: "Establish the planned route", body: "Record the expected legs and milestones so later events can be compared with the original plan." }, { heading: "Distinguish a delay from a data gap", body: "A quiet event stream may indicate a missed update rather than a stopped shipment. Keep source freshness visible." }, { heading: "Compare with relevant context", body: "Review historical patterns alongside current network conditions without treating a forecast as a guarantee." }] },
  { slug: "chain-of-custody", type: "Briefing", title: "Chain-of-custody data across global trade", summary: "Preserve a reviewable sequence of handoffs, sources, and timestamps.", image: "photo-1553413077-190dd305871c", sections: [{ heading: "Record each handoff", body: "Capture the responsible party, location, timestamp, and event source at each transfer." }, { heading: "Preserve the original record", body: "Keep source identifiers and values available when events are normalized for cross-system review." }, { heading: "Make gaps explicit", body: "Flag missing, conflicting, or late updates instead of implying a complete chain where the data is incomplete." }] },
  { slug: "connecting-supply-systems", type: "Implementation note", title: "Connecting disparate systems across a supply network", summary: "An implementation pattern for aligning events without replacing systems of record.", image: "photo-1516321318423-f06f85e504b3", sections: [{ heading: "Map the existing sources", body: "Start by documenting owners, identifiers, formats, and update cadence for each system in scope." }, { heading: "Agree on shared event meaning", body: "Define how each source maps to a common event model and identify where interpretation is required." }, { heading: "Expand in reviewable stages", body: "Validate a small set of handoffs, review event quality with operators, and then add partners or regions." }] },
];

const industryWorkflows: Record<string, ContentSection[]> = {
  "cold-chain": [
    { heading: "Establish shipment identity", body: "Connect the shipment reference to the carrier, facility, and sensor records used by the teams responsible for the movement." },
    { heading: "Keep handling events in sequence", body: "Review pickup, transfer, storage, and delivery milestones with their source and reported time. Keep sensor readings associated with the relevant shipment and interval." },
    { heading: "Route exceptions for review", body: "Make gaps in readings, delayed handoffs, or threshold alerts visible to the designated team. The workflow should preserve evidence and leave disposition decisions to accountable staff." },
  ],
  "customs-border": [
    { heading: "Connect pre-arrival information", body: "Relate shipment references, planned crossing details, and document-status updates before the movement reaches the border." },
    { heading: "Follow release and transfer milestones", body: "Compare arrival, inspection, release, and onward-departure events while retaining the source and local timestamp for each update." },
    { heading: "Separate dwell from missing data", body: "Check source freshness and facility handoffs before concluding that a shipment is stationary. Escalate unresolved gaps with the shipment and border context attached." },
  ],
  "port-rail": [
    { heading: "Map terminal and rail identifiers", body: "Relate booking, container, train, and shipment references so port and inland events can be followed across partner systems." },
    { heading: "Track the transfer sequence", body: "Bring gate, loading, departure, interchange, and arrival milestones into one sequence, keeping planned times distinct from reported events." },
    { heading: "Assess downstream dependencies", body: "When a milestone changes, identify the next scheduled handoff and shipments that may require review. Keep any re-planning decision with the responsible operator." },
  ],
  "warehouse-operations": [
    { heading: "Join appointments to shipments", body: "Use agreed shipment and facility identifiers to relate appointment schedules to arrival, check-in, loading, and release events." },
    { heading: "Make facility status interpretable", body: "Retain the source and meaning of each status, including whether it is an appointment update, a gate event, or a warehouse-system record." },
    { heading: "Coordinate the next handoff", body: "Show teams what has been confirmed and what remains pending before updating the carrier or destination plan." },
  ],
  "systems-integration": [
    { heading: "Inventory sources and owners", body: "List systems, partners, interfaces, business owners, identifiers, update cadence, and access constraints for the selected workflow." },
    { heading: "Define mappings and exception rules", body: "Agree on field mappings, event meanings, time zones, duplicate handling, and how invalid or incomplete records should be reported." },
    { heading: "Test with operational examples", body: "Validate normal, delayed, duplicate, and missing-event cases with source owners. Confirm monitoring and support responsibilities before expanding scope." },
  ],
  "network-performance": [
    { heading: "Define comparable groups", body: "Choose lanes, partners, or facilities that share an operating definition and a consistent review period." },
    { heading: "Inspect event coverage", body: "Check milestone completeness, source freshness, and exceptions before comparing performance. Note where partner feeds do not represent the same stage." },
    { heading: "Trace differences to handoffs", body: "Review the shipments and transfer points behind a pattern, then agree on a follow-up question with the process owner." },
  ],
};

const resourcePractice: Record<string, { heading: string; intro: string; checks: string[] }> = {
  "landed-cost-at-the-border": {
    heading: "A practical review checklist",
    intro: "Use this sequence to make a border-cost review traceable before comparing charges or estimating exposure.",
    checks: ["Line up arrival, release, transfer, and departure times with each event source.", "Separate confirmed charges from estimates and associate each charge with its shipment and facility.", "Record which missing document or milestone would change the current assessment."],
  },
  "exception-automation": {
    heading: "Decide what should remain reviewable",
    intro: "Automation scope is easier to govern when rules, evidence, and ownership are explicit.",
    checks: ["Start with a repeatable, low-impact step that has stable inputs and a clearly defined outcome.", "Identify cases that must stop for human confirmation, including conflicting or stale data.", "Log the triggering event, applied rule, resulting action, and any human override."],
  },
  "shipment-emissions-data": {
    heading: "Document the calculation basis",
    intro: "An estimate is only comparable when its boundaries and assumptions can be checked.",
    checks: ["Specify which transport legs and activity are included in the shipment boundary.", "Record mode, distance, weight, emission-factor source, allocation method, and calculation version.", "Flag estimated inputs and missing values so reviewers can distinguish measured from assumed data."],
  },
  "routing-variation": {
    heading: "Separate route change from event gap",
    intro: "Before explaining a delay, establish what was planned, what was reported, and where the stream may be incomplete.",
    checks: ["Keep the planned legs and their expected milestones available beside actual events.", "Verify timestamp time zones, source freshness, and whether a late update arrived out of sequence.", "Compare only movements with a stated, relevant set of route and operating conditions."],
  },
  "chain-of-custody": {
    heading: "Build a reviewable handoff record",
    intro: "A useful chain-of-custody view makes the responsible party and source of each transition inspectable.",
    checks: ["Capture who or what reported the handoff, its location, timestamp, and shipment reference.", "Preserve the original source record alongside normalized fields and any transformation.", "Mark missing, conflicting, or corrected events instead of implying a complete sequence."],
  },
  "connecting-supply-systems": {
    heading: "Prepare a first integration scope",
    intro: "A focused first connection gives system and operations owners a manageable way to validate the event model.",
    checks: ["Document one workflow, its source owners, identifiers, formats, and expected update cadence.", "Agree on event mappings, error handling, access controls, and how source context is retained.", "Set acceptance checks for completeness, freshness, duplicates, and exception handling before adding more partners."],
  },
};

function resolveRoute(requestedPath: string): { route: Route; detail: string } {
  const requested = requestedPath.replace(/^#\/?/, "").split("?")[0].replace(/^\/+|\/+$/g, "") || "home";
  const [base, slug] = requested.split("/");

  if (base === "product") {
    return slug && products.some((product) => product.key === slug)
      ? { route: "product-detail", detail: slug }
      : { route: "product", detail: "" };
  }
  if (base === "solutions") {
    return slug && solutionCards.some((solution) => solution.slug === slug)
      ? { route: "industry-detail", detail: slug }
      : { route: "solutions", detail: "" };
  }
  if (base === "resources") {
    return slug && resourceCards.some((resource) => resource.slug === slug)
      ? { route: "resource-detail", detail: slug }
      : { route: "resources", detail: "" };
  }
  if (base === "company") {
    return slug === "about" || slug === "team" || slug === "careers"
      ? { route: slug, detail: "" }
      : { route: "company", detail: "" };
  }
  if (base === "pricing") return { route: "pricing", detail: "" };
  if (base === "contact") return { route: "contact", detail: "" };
  return { route: "home", detail: "" };
}

const imageUrl = (photo: string, width = 1400) =>
  `https://images.unsplash.com/${photo}?auto=format&fit=crop&w=${width}&q=85`;

function Arrow({ diagonal = false }: { diagonal?: boolean }) {
  const Icon = diagonal ? ArrowUpRight : ArrowRight;
  return <Icon className="icon" size={16} strokeWidth={1.5} aria-hidden="true" />;
}

function Button({ children, href, secondary = false }: { children: ReactNode; href: string; secondary?: boolean }) {
  return <a className={`btn${secondary ? " s" : ""}`} href={href}><span className="bt"><span>{children}</span><span aria-hidden="true">{children}</span></span><Arrow /></a>;
}

function Rail({ label }: { label: string }) {
  return <div className="rail"><span className="eb rv">[ {label} ]</span></div>;
}

function Frame({ label, children, className = "" }: { label: string; children: ReactNode; className?: string }) {
  return <div className={`frame ${className}`}><Rail label={label} /><div className="main">{children}</div></div>;
}

const chartLabels = ["06", "08", "10", "12", "14", "16", "18"];

const chartLineData = {
  labels: chartLabels,
  datasets: [{
    label: "Observed movement",
    data: [12, 16, 15, 23, 21, 31, 37],
    borderColor: "#2E90FA",
    backgroundColor: "rgba(46, 144, 250, .16)",
    fill: true,
    pointRadius: 0,
    pointHoverRadius: 4,
    tension: .38,
  }],
};

const chartBarData = {
  labels: ["North", "West", "Central", "South", "East"],
  datasets: [
    { label: "Planned", data: [34, 27, 39, 31, 43], backgroundColor: "#2E90FA", borderRadius: 3 },
    { label: "Observed", data: [28, 33, 35, 25, 38], backgroundColor: "rgba(201, 216, 245, .44)", borderRadius: 3 },
  ],
};

const chartConnectData = {
  labels: ["ERP", "WMS", "TMS", "API", "EDI"],
  datasets: [{ label: "Connected events", data: [36, 29, 44, 32, 25], backgroundColor: "#2E90FA", borderRadius: 3 }],
};

const chartForecastData = {
  labels: chartLabels,
  datasets: [
    { label: "Observed", data: [13, 16, 15, 23, 25, null, null], borderColor: "#2E90FA", backgroundColor: "rgba(46, 144, 250, .12)", fill: true, pointRadius: 0, tension: .35 },
    { label: "Forecast", data: [null, null, null, 23, 25, 29, 34], borderColor: "#F79009", backgroundColor: "transparent", borderDash: [5, 5], fill: false, pointRadius: 0, tension: .35, spanGaps: true },
  ],
};

const chartDoughnutData = {
  labels: ["In transit", "At node", "Delivered", "Needs review"],
  datasets: [{ data: [42, 24, 28, 6], backgroundColor: ["#2E90FA", "#0054D1", "#C9D8F5", "#F79009"], borderColor: "#1A1D21", borderWidth: 4, hoverOffset: 5 }],
};

function chartAxesOptions(duration: number): ChartOptions<"line"> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration },
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "#1A1D21", titleColor: "#FFFFFF", bodyColor: "#C9D8F5", borderColor: "rgba(201,216,245,.18)", borderWidth: 1, displayColors: false },
    },
    scales: {
      x: { grid: { display: false }, border: { display: false }, ticks: { color: "#C9D8F5", font: { size: 10 } } },
      y: { beginAtZero: true, grid: { color: "rgba(201,216,245,.1)" }, border: { display: false }, ticks: { color: "#C9D8F5", font: { size: 10 }, maxTicksLimit: 5 } },
    },
  };
}

function barOptions(duration: number): ChartOptions<"bar"> {
  return {
    responsive: true,
    maintainAspectRatio: false,
    animation: { duration },
    plugins: {
      legend: { display: false },
      tooltip: { backgroundColor: "#1A1D21", titleColor: "#FFFFFF", bodyColor: "#C9D8F5", borderColor: "rgba(201,216,245,.18)", borderWidth: 1, displayColors: false },
    },
    scales: {
      x: { grid: { display: false }, border: { display: false }, ticks: { color: "#C9D8F5", font: { size: 9 } } },
      y: { beginAtZero: true, grid: { color: "rgba(201,216,245,.1)" }, border: { display: false }, ticks: { color: "#C9D8F5", font: { size: 10 }, maxTicksLimit: 5 } },
    },
  };
}

function ProductArt({ kind }: { kind: string }) {
  const [animationDuration, setAnimationDuration] = useState(0);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updateDuration = () => setAnimationDuration(preference.matches ? 0 : 650);
    updateDuration();
    preference.addEventListener("change", updateDuration);
    return () => preference.removeEventListener("change", updateDuration);
  }, []);

  const options = chartAxesOptions(animationDuration);
  const title = kind === "connect" ? "SOURCE ACTIVITY" : kind === "insight" ? "LANE PERFORMANCE" : kind === "predict" ? "ETA OUTLOOK" : kind === "command" ? "NETWORK OVERVIEW" : "MOVEMENT EVENTS";

  return (
    <div className={`art chart-panel chart-${kind}`} role="img" aria-label={`${title.toLowerCase()} example chart using illustrative data`}>
      <div className="chart-panel-head"><span>{title}</span><span className="chart-demo"><i /> ILLUSTRATIVE DATA</span></div>
      <div className="chart-canvas">
        {kind === "insight" || kind === "connect" ? (
          <Bar data={kind === "connect" ? chartConnectData : chartBarData} options={barOptions(animationDuration)} aria-label={kind === "connect" ? "Illustrative connected source activity bar chart" : "Illustrative lane performance bar chart"} />
        ) : kind === "command" ? (
          <Doughnut data={chartDoughnutData} options={{ responsive: true, maintainAspectRatio: false, cutout: "72%", animation: { duration: animationDuration }, plugins: { legend: { display: false }, tooltip: { backgroundColor: "#1A1D21", titleColor: "#FFFFFF", bodyColor: "#C9D8F5", borderColor: "rgba(201,216,245,.18)", borderWidth: 1 } } }} aria-label="Illustrative network distribution chart" />
        ) : (
          <Line data={kind === "predict" ? chartForecastData : chartLineData} options={options} aria-label={kind === "predict" ? "Illustrative forecast line chart" : "Illustrative shipment activity line chart"} />
        )}
      </div>
      <div className="chart-panel-foot"><Activity size={13} aria-hidden="true" /><span>Sample data · not a live operational feed</span></div>
    </div>
  );
}

function HomePage({ selectedProduct, setSelectedProduct }: { selectedProduct: number; setSelectedProduct: (index: number) => void }) {
  const selected = products[selectedProduct];
  const [heroVideoEnabled, setHeroVideoEnabled] = useState(false);

  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const updatePlayback = () => setHeroVideoEnabled(!preference.matches);
    updatePlayback();
    preference.addEventListener("change", updatePlayback);
    return () => preference.removeEventListener("change", updatePlayback);
  }, []);

  return (
    <>
      <section className="sec hero d">
        <div className="yard" style={{ backgroundImage: "url(https://images.pexels.com/videos/15187012/cargo-ship-container-container-ship-crane-15187012.jpeg?auto=compress&cs=tinysrgb&w=1920)" }}>
          <video className="hero-video" autoPlay={heroVideoEnabled} loop={heroVideoEnabled} muted playsInline preload={heroVideoEnabled ? "metadata" : "none"} poster="https://images.pexels.com/videos/15187012/cargo-ship-container-container-ship-crane-15187012.jpeg?auto=compress&cs=tinysrgb&w=1920" aria-hidden="true" tabIndex={-1}>
            <source src="https://videos.pexels.com/video-files/15187012/15187012-uhd_2560_1440_30fps.mp4" type="video/mp4" />
          </video>
        </div>
        <div className="frame">
          <div className="rail"><span className="eb mask"><span className="rise">Supply chain operations</span></span></div>
          <div className="main"><h1 className="h1"><span className="mask"><span className="rise">Connected</span></span><span className="mask"><span className="rise">movement.</span></span><span className="mask"><span className="rise"><span className="hl">Clear context.</span></span></span></h1></div>
          <div className="sub"><div /><div><span className="mask"><p className="up">Bring shipment events, partner updates, and system signals into one traceable view.</p></span><div className="btns drop"><Button href="/product">Explore the platform</Button><Button href="/solutions" secondary>Browse solutions</Button></div></div></div>
        </div>
      </section>
      <section className="sec about d clip" id="about">
        <Frame label="About Limen"><p className="lead bl rv">Movement crosses systems, partners, and modes. <span className="hl">Limen</span> connects the events that describe what is happening.</p>
          <div className="row"><div className="bl rv"><p className="p">A shipment can pass through several teams and platforms before it reaches its destination. Limen brings those operational events into a shared, traceable view without assuming the systems of record need to change.</p>
            <div className="stats"><div><b>01</b><span>Connect existing sources</span></div><div><b>02</b><span>Keep event context</span></div><div><b>03</b><span>Coordinate review</span></div></div></div>
            <div className="card rv"><span className="eb incident-label"><Activity size={14} aria-hidden="true" /> Illustrative event</span><p><b>09:40 UTC</b> A rail departure update is received.</p><p>Source: carrier feed. Shipment status: in transit. Event history remains available for review.</p><p className="mu" style={{ color: "var(--ac)" }}>Example data · not a live feed</p></div>
          </div>
          <div className="mq-rule" aria-hidden="true" />
          <div className="mq bl"><div>{["ERP", "WMS", "TMS", "CARRIERS", "WAREHOUSES", "PORTS", "RAIL", "AIR"].map((item, i) => <span key={i}>{item}</span>)}{["ERP", "WMS", "TMS", "CARRIERS", "WAREHOUSES", "PORTS", "RAIL", "AIR"].map((item, i) => <span key={`repeat-${i}`}>{item}</span>)}</div></div>
        </Frame>
      </section>
      <section className="sec l" id="platform">
        <div className="ct rv"><span className="eb">[ Platform ]</span><h2 className="h2">Five products. <span className="hl">One</span> layer.</h2></div>
        <div className="tabs rv"><div className="menu" role="tablist" aria-label="Limen products">{products.map((product, index) => <button key={product.key} type="button" className={selectedProduct === index ? "on" : ""} role="tab" aria-selected={selectedProduct === index} onClick={() => setSelectedProduct(index)}><span>{product.name.replace("Limen ", "")}</span><span>0{index + 1}</span><Arrow diagonal /></button>)}</div>
          <div className="pane" role="tabpanel"><div className="pane-copy"><span className="eb" style={{ color: "var(--ac)" }}>[ {selected.tier} ]</span><h3 className="h2">{selected.name}</h3><p className="lead" style={{ fontSize: "1.5rem" }}>{selected.title}</p><p className="p mu">{selected.description}</p><ul><li>Designed for {selected.audience.toLowerCase()}.</li></ul><Button href={`/product/${selected.key}`} secondary>Explore {selected.name}</Button></div><ProductArt kind={selected.key} /></div>
        </div>
      </section>
      <section className="sec integ l clip" id="integration">
        <Frame label="Integration" className="bl"><h2 className="h2 rv">Connect first. <span className="hl">Improve with context.</span></h2>
          {[["Map the sources", "Identify system owners, identifiers, event formats, and update cadence before choosing an integration path.", "ERP · WMS · TMS · carrier feeds"], ["Align event meaning", "Normalize milestones and exception types while retaining each source and its original timestamp.", "APIs · webhooks · EDI · files"], ["Put signals to work", "Give teams a shared view for review, reporting, and event-linked workflows.", "Dashboards · alerts · workflows"]].map((step, index) => <div className="step rv" key={step[0]}><div className="dia"><b>0{index + 1}</b></div><div><h3 className="h3">{step[0]}</h3><p className="p">{step[1]}</p></div><p className="eb step-meta">{step[2]}</p></div>)}
        </Frame>
      </section>
      <section className="sec pr d" id="principles">
        <Frame label="Principles"><h2 className="h2 rv">Infrastructure should stay <span className="hl">independent.</span></h2><div className="g4 rv">{[["Connect, don't replace", "Build on existing systems and operating relationships."], ["Show the source", "Keep each event traceable to its origin."], ["Explain the signal", "Make definitions, gaps, and assumptions inspectable."], ["Keep people accountable", "Use automation to support decisions, not obscure them."]].map((item) => <div key={item[0]}><h3 className="h3">{item[0]}</h3><p className="p mu">{item[1]}</p></div>)}</div></Frame>
      </section>
      <section className="sec dep l clip" id="deployment">
        <Frame label="Deployment" className="bl"><h2 className="h2 rv">Start with the <span className="hl">network you have.</span></h2>
          <div className="stack">{[["View", "Connect", "Bring existing carrier, TMS, WMS, and ERP events into a shipment timeline.", "view"], ["Insight", "Understand", "Compare routes and partners using shared event definitions.", "insight"], ["Predict", "Plan", "Review forecasts alongside their supporting data and uncertainty.", "predict"]].map((item, index) => <article className="sc" key={item[0]}><div><span className="eb" style={{ color: "var(--ac)" }}>[ 0{index + 1} · {item[1]} ]</span><div><h3 className="h3 sc-title">{item[0]}</h3><p className="p">{item[2]}</p></div></div><ProductArt kind={item[3]} /></article>)}</div>
          <div className="demo-link"><Button href="/contact">Book a demo</Button></div>
        </Frame>
      </section>
      <section className="sec ben" id="benefits"><div className="pin"><div className="hd"><span className="eb">[ Outcomes ]</span><h2 className="h2">Make each handoff <span className="hl">visible.</span></h2></div>
        <div className="track-window" id="track-window" role="region" aria-label="Limen operating results">
          <div className="track" id="track"><div className="unit"><span className="result-mark"><LimenMark /></span><span className="eb">NETWORK<br />SIGNAL</span></div>{[["01", "Follow each update back to its source.", "TRACE"], ["02", "Connect existing systems and partner feeds.", "CONNECT"], ["03", "See which shipments a disruption may affect.", "UNDERSTAND"], ["04", "Keep decisions tied to event context.", "RESPOND"]].map((item, index) => <article className="bc" data-result-index={index} key={item[0]}><span className="eb">{item[2]}</span><div><b>{item[0]}</b><p className="p">{item[1]}</p></div></article>)}</div>
        </div>
        <div className="benefits-progress" aria-hidden="true"><span>SCROLL TO EXPLORE</span><div><i id="benefits-fill" /></div><span><b id="benefits-current">01</b> — 04</span></div>
      </div></section>
      <section className="sec faq l"><Frame label="FAQ"><h2 className="h2 rv">Frequently <span className="hl">asked</span> questions</h2><FaqList /></Frame></section>
      <CtaBand />
    </>
  );
}

function FaqList() {
  return <div className="ac1 rv">{faqs.map(([question, answer]) => <details key={question}><summary>{question}</summary><p>{answer}</p></details>)}</div>;
}

function CtaBand() {
  return <section className="sec l cta-band"><div className="rv"><h2 className="h2">Start with the <span className="hl">handoff.</span></h2><p className="p">Share the systems, partners, or shipment events you want to connect.</p><Button href="/contact">Talk with Limen</Button></div></section>;
}

function PageIntro({ label, title, lead }: { label: string; title: ReactNode; lead: string }) {
  return <section className="sec d ph"><span className="eb">[ {label} ]</span><h1 className="h1">{title}</h1><p className="lead mu">{lead}</p></section>;
}

function ProductPage() {
  return <>
    <PageIntro label="Product" title={<>One platform. Clearer <span className="hl">movement.</span></>} lead="Connect shipment events, investigate performance, and coordinate decisions using the systems and partners already in your network." />
    {products.map((product, index) => <section className={`sec product-detail ${index % 2 ? "d" : "l"}`} key={product.key}><div className="product-detail-grid"><div><span className="eb" style={{ color: "var(--ac)" }}>[ {product.tier} ]</span><h2 className="h2">{product.name}</h2><p className="lead">{product.title}</p><p className="p mu">{product.description}</p><ul><li>Designed for {product.audience.toLowerCase()}.</li></ul><a className="resource-link" href={`/product/${product.key}`}>Explore {product.name} <Arrow /></a></div><ProductArt kind={product.key} /></div></section>)}
    <section className="sec d product-layers"><span className="eb">[ Shared foundation ]</span><h2 className="h2">A common layer for <span className="hl">operations</span></h2><div className="g4">{[["Connect", "Bring existing systems and partner feeds together."], ["Normalize", "Align event meaning while preserving source context."], ["Understand", "Review movement, exceptions, and patterns."], ["Coordinate", "Keep alerts and actions linked to the event."]].map((layer) => <div key={layer[0]}><span className="eb" style={{ color: "var(--ac)" }}>Platform layer</span><h3 className="h3">{layer[0]}</h3><p className="mu">{layer[1]}</p></div>)}</div></section>
    <CtaBand />
  </>;
}

function SolutionsPage() {
  return <>
    <PageIntro label="Solutions" title={<>Built around the <span className="hl">handoff.</span></>} lead="Explore practical ways to connect shipment events across facilities, partners, and modes." />
    <section className="sec l solution-cards"><div className="g3">{solutionCards.map((card, index) => <article className="box rv solution-card" key={card.slug}><div className="solution-image" role="img" aria-label={card.title} style={{ backgroundImage: `url(${imageUrl(card.image, 1000)})` }}><span className="card-index">0{index + 1}</span></div><div className="solution-card-copy"><span className="tag">{card.tag}</span><h3 className="h3">{card.title}</h3><p className="mu">{card.summary}</p><a className="resource-link" href={`/solutions/${card.slug}`}>Explore this workflow <Arrow /></a></div></article>)}</div></section>
    <section className="sec d market-entry"><span className="eb">[ Implementation approach ]</span><h2 className="h2">Start with the <span className="hl">signals</span> you need.</h2><div className="tl">{["Map the systems, milestones, and partners in scope.", "Agree on event meanings, source handling, and ownership.", "Connect a focused workflow and review data quality.", "Expand when the operating team is ready."].map((item, index) => <div key={item}><b>0{index + 1}</b><p className="lead">{item}</p></div>)}</div></section>
    <CtaBand />
  </>;
}

function ResourcesPage() {
  return <>
    <PageIntro label="Resources" title={<>Practical notes for <span className="hl">complex movement.</span></>} lead="Guides and briefings on event quality, integration, exception workflows, and operational context." />
    <section className="sec l resource-cards"><div className="g3">{resourceCards.map((card, index) => <article className="box rv resource-card" key={card.slug}><div className="resource-image" role="img" aria-label={`Editorial image for ${card.title}`} style={{ backgroundImage: `url(${imageUrl(card.image, 1000)})` }}><span className="card-index">0{index + 1}</span></div><span className="tag resource-kind">{card.type}</span><h3 className="h3">{card.title}</h3><p className="mu">{card.summary}</p><a className="resource-link" href={`/resources/${card.slug}`}>Read the briefing <Arrow /></a></article>)}</div></section>
    <section className="sec d api-section"><div><span className="eb" style={{ color: "var(--ac)" }}>[ Developer resources ]</span><h2 className="h2">Connect through <span className="hl">open interfaces.</span></h2><p className="p mu">Use APIs, webhooks, EDI, or agreed file exchange to connect the systems already in your operating environment.</p><a className="resource-link" href="/product/connect">Explore Limen Connect <Arrow /></a></div><pre className="code">GET <i>/v1/shipments/{'{shipment_id}'}</i>{"\n\n"}{"{"}{"\n"}  "event_source": "<u>carrier_api</u>",{"\n"}  "event_type": "arrival",{"\n"}  "occurred_at": "2026-04-12T09:30:00Z",{"\n"}  "status": "reported"{"\n"}{"}"}</pre></section>
    <CtaBand />
  </>;
}

function CompanyPage() {
  return <>
    <PageIntro label="Company" title={<>Infrastructure for the spaces <span className="hl">between.</span></>} lead="Limen focuses on the handoffs where systems, partners, and modes meet." />
    <section className="sec l company-origin"><span className="eb">[ Our focus ]</span><h2 className="h2">Make movement easier to <span className="hl">understand.</span></h2><p className="p">Supply chains depend on many systems and organizations. Limen connects their operational events while keeping each source visible, so teams can work from a clearer shared record.</p><div className="company-image" role="img" aria-label="Cargo containers moving through a global port" style={{ backgroundImage: `linear-gradient(180deg,rgba(26,29,33,.08),rgba(26,29,33,.44)),url(${imageUrl("photo-1494412574643-ff11b0a5c1c3", 1800)})` }} /><div className="g3">{[["Keep context", "Preserve the source and timing behind each update."], ["Respect the stack", "Connect existing systems instead of assuming they will be replaced."], ["Make uncertainty visible", "Show missing or conflicting data so teams can review it."]].map((item, index) => <div className="box rv" key={item[0]}><span className="eb" style={{ color: "var(--ac)" }}>Principle 0{index + 1}</span><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></div>)}</div></section>
    <section className="sec d company-values"><span className="eb">[ Explore Limen ]</span><div className="g3 company-links">{[["About", "The problem Limen is built to address.", "/company/about"], ["Team", "How product, systems, and operations thinking come together.", "/company/team"], ["Careers", "Learn about working on connected supply-chain infrastructure.", "/company/careers"]].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p><a className="resource-link" href={item[2]}>Explore {item[0].toLowerCase()} <Arrow /></a></article>)}</div></section>
    <CtaBand />
  </>;
}

function ProductDetailPage({ slug }: { slug: string }) {
  const product = products.find((item) => item.key === slug) ?? products[0];
  const detail = productDetailCopy[product.key];

  return <>
    <PageIntro label={`Product · ${product.tier}`} title={product.name} lead={product.title} />
    <section className="sec l product-detail">
      <div className="product-detail-grid">
        <div className="detail-copy">
          <span className="eb" style={{ color: "var(--ac)" }}>[ What it does ]</span>
          <p className="lead">{detail.overview}</p>
          <ul>{detail.capabilities.map((capability) => <li key={capability}>{capability}</li>)}</ul>
          <Button href="/contact">Discuss {product.name}</Button>
        </div>
        <ProductArt kind={product.key} />
      </div>
    </section>
    <section className="sec d product-layers">
      <span className="eb">[ In practice ]</span>
      <div className="g2 detail-sections">{detail.sections.map((section, index) => <article key={section.heading}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1}</span><h2 className="h3">{section.heading}</h2><p className="p mu">{section.body}</p></article>)}</div>
      <a className="resource-link" href="/product">Back to the platform <Arrow /></a>
    </section>
    <section className="sec l product-layers detail-workflow">
      <span className="eb">[ Typical workflow ]</span>
      <h2 className="h2">From connected event to <span className="hl">clearer action.</span></h2>
      <div className="g3 detail-flow">{detail.workflow.map((step, index) => <article className="box" key={step.heading}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1}</span><h3 className="h3">{step.heading}</h3><p className="mu">{step.body}</p></article>)}</div>
      <p className="p detail-footnote">The exact data sources and workflows depend on the systems, event quality, and operating requirements agreed for each deployment.</p>
    </section>
    <CtaBand />
  </>;
}

function IndustryDetailPage({ slug }: { slug: string }) {
  const industry = solutionCards.find((item) => item.slug === slug) ?? solutionCards[0];

  return <>
    <PageIntro label={`Solution · ${industry.tag}`} title={industry.title} lead={industry.summary} />
    <section className="sec l industry-detail">
      <div className="industry-detail-grid">
        <div className="industry-image" role="img" aria-label={`${industry.title} operations`} style={{ backgroundImage: `url(${imageUrl(industry.image, 1600)})` }} />
        <div><span className="eb" style={{ color: "var(--ac)" }}>[ Operational focus ]</span><h2 className="h2">Follow the <span className="hl">event chain.</span></h2><ul className="detail-list">{industry.capabilities.map((item) => <li key={item}>{item}</li>)}</ul></div>
      </div>
    </section>
    <section className="sec d product-layers detail-workflow">
      <span className="eb">[ Operational workflow ]</span>
      <h2 className="h2">Connect the <span className="hl">handoffs.</span></h2>
      <div className="g3 detail-flow">{industryWorkflows[industry.slug].map((step, index) => <article className="box" key={step.heading}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1}</span><h3 className="h3">{step.heading}</h3><p className="mu">{step.body}</p></article>)}</div>
    </section>
    <section className="sec l product-layers"><span className="eb">[ Questions to resolve ]</span><div className="g2 detail-sections">{industry.sections.map((section, index) => <article key={section.heading}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1}</span><h2 className="h3">{section.heading}</h2><p className="p mu">{section.body}</p></article>)}</div><a className="resource-link" href="/solutions">Explore all solutions <Arrow /></a></section>
    <CtaBand />
  </>;
}

function ResourceDetailPage({ slug }: { slug: string }) {
  const resource = resourceCards.find((item) => item.slug === slug) ?? resourceCards[0];
  const practice = resourcePractice[resource.slug];

  return <>
    <PageIntro label={`Resource · ${resource.type}`} title={resource.title} lead={resource.summary} />
    <section className="sec l resource-article">
      <div className="resource-article-image" role="img" aria-label={`Editorial image for ${resource.title}`} style={{ backgroundImage: `url(${imageUrl(resource.image, 1800)})` }} />
      <article className="article-copy">{resource.sections.map((section) => <section key={section.heading}><h2 className="h3">{section.heading}</h2><p className="p">{section.body}</p></section>)}</article>
      <aside className="resource-practice"><span className="eb">[ Apply the ideas ]</span><h2 className="h2">{practice.heading}</h2><p className="p">{practice.intro}</p><ul>{practice.checks.map((check) => <li key={check}>{check}</li>)}</ul></aside>
      <a className="resource-link" href="/resources">Back to resources <Arrow /></a>
    </section>
    <CtaBand />
  </>;
}

function AboutPage() {
  return <>
    <PageIntro label="Company · About" title={<>Designed for the spaces <span className="hl">between.</span></>} lead="Limen focuses on the operational context that can be lost when movement crosses systems, organizations, and modes." />
    <section className="sec l company-origin"><span className="eb">[ Why Limen ]</span><h2 className="h2">Make the handoff <span className="hl">understandable.</span></h2><p className="p">A shipment may pass through multiple teams and platforms before it reaches its destination. Limen connects the events that describe that movement, while preserving where each update came from.</p><div className="g3">{[["Connect", "Work with existing systems and partner feeds."], ["Contextualize", "Align event meaning without discarding source details."], ["Coordinate", "Help teams review the same operational picture."]].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div></section>
    <section className="sec d company-values"><span className="eb">[ What guides the product ]</span><h2 className="h2">Infrastructure should make the source <span className="hl">clear.</span></h2><div className="g3">{[
      ["Connect without displacement", "Integrate with the systems and partner relationships already in use. Start with the workflow in scope rather than assuming a wholesale replacement."],
      ["Preserve the event context", "Keep source identity, timestamps, and the original operational meaning available as information is aligned across systems."],
      ["Support accountable review", "Present signals and gaps in a way that helps teams investigate. People remain responsible for operational decisions."],
    ].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div></section>
    <section className="sec l market-entry"><span className="eb">[ A considered start ]</span><h2 className="h2">Start with one <span className="hl">operational question.</span></h2><p className="p">A practical engagement begins with the movement, handoff, or exception teams need to understand. From there, the relevant systems and event definitions can be scoped and validated with their owners.</p></section>
    <CtaBand />
  </>;
}

function TeamPage() {
  return <>
    <PageIntro label="Company · Team" title={<>Build across <span className="hl">disciplines.</span></>} lead="Supply-chain infrastructure depends on software, data, integration, and operational understanding working together." />
    <section className="sec l company-values"><span className="eb">[ How we work ]</span><div className="g3">{[["Product and design", "Start with the decisions teams need to make and the context required to make them."], ["Engineering and data", "Build dependable connections, clear event models, and explainable outputs."], ["Operations and integration", "Work with real system boundaries, partner processes, and implementation constraints."]].map((item) => <article className="box" key={item[0]}><h2 className="h3">{item[0]}</h2><p className="mu">{item[1]}</p></article>)}</div></section>
    <section className="sec d market-entry"><span className="eb">[ Shared working principles ]</span><h2 className="h2">A shared focus on <span className="hl">clarity.</span></h2><p className="p mu">We value careful definitions, visible evidence, and useful collaboration across technical and operational teams. The work includes asking what a source can reliably say, how an event should be interpreted, and what the operator needs to decide next.</p><div className="g3">{[["Define together", "Agree on event terms and ownership with the people who provide and use the data."], ["Validate in context", "Review mappings and exceptions against representative workflows, not only ideal records."], ["Improve deliberately", "Make changes traceable and review their effect before widening a workflow."]].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div></section>
    <CtaBand />
  </>;
}

function CareersPage() {
  return <>
    <PageIntro label="Company · Careers" title={<>Work on meaningful <span className="hl">infrastructure.</span></>} lead="Help make movement across systems and organizations easier to understand." />
    <section className="sec l company-origin"><span className="eb">[ Working at Limen ]</span><h2 className="h2">Make complex systems <span className="hl">clearer.</span></h2><p className="p">The work spans product, software, data, and supply-chain operations. We value people who investigate the details, communicate uncertainty clearly, and build for how teams actually work.</p><div className="g3">{[["Work across boundaries", "Connect technical decisions to real operational workflows."], ["Prefer clarity", "Make assumptions and trade-offs easy to inspect."], ["Build with care", "Treat reliability, accessibility, and privacy as product requirements."]].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div><div className="careers-note"><p className="p">For current role availability and application details, contact the Limen team.</p><Button href="/contact">Get in touch</Button></div></section>
    <section className="sec d company-values"><span className="eb">[ Areas of contribution ]</span><h2 className="h2">Different perspectives. <span className="hl">Shared responsibility.</span></h2><div className="g3">{[
      ["Product and experience", "Shape workflows and interfaces around how operations teams monitor movement, investigate exceptions, and hand off decisions."],
      ["Software and data", "Build and maintain integrations, event models, analytical tools, and reliable foundations for connected operations."],
      ["Implementation and operations", "Understand source-system constraints, coordinate with stakeholders, and help validate that configured workflows fit their intended use."],
    ].map((item) => <article className="box" key={item[0]}><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div><p className="p careers-disclaimer">This page describes the kinds of work involved; it does not represent a list of current vacancies. Contact Limen to ask about opportunities.</p></section>
  </>;
}

function PricingPage() {
  return <>
    <PageIntro label="Pricing" title={<>Scope the work. <span className="hl">Know the basis.</span></>} lead="Limen pricing is discussed against the systems, shipment activity, capabilities, and support model in scope." />
    <section className="sec l pricing-section"><div className="g3">{[["Network scope", "Systems, partners, regions, and event sources to connect."], ["Product capabilities", "Visibility, analytics, prediction, integrations, and workflows selected for the deployment."], ["Operating requirements", "Expected usage, service needs, implementation steps, and ongoing support."]].map((item, index) => <article className="box" key={item[0]}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1} · Pricing input</span><h2 className="h3">{item[0]}</h2><p className="mu">{item[1]}</p></article>)}</div><div className="pricing-note"><h2 className="h3">No assumed fit.</h2><p className="p">A conversation starts with your current systems and workflows. The scope and commercial terms are reviewed before implementation begins.</p><Button href="/contact">Discuss pricing</Button></div></section>
    <section className="sec d market-entry"><span className="eb">[ How scoping works ]</span><h2 className="h2">A proposal built from <span className="hl">your requirements.</span></h2><div className="g3">{[
      ["Understand the workflow", "Discuss the movement, decisions, partners, and systems you want to bring into scope."],
      ["Define the configuration", "Review selected capabilities, expected usage, integration responsibilities, and support requirements."],
      ["Confirm the plan", "Document assumptions, implementation boundaries, and commercial terms for review before work begins."],
    ].map((item, index) => <article className="box" key={item[0]}><span className="eb" style={{ color: "var(--ac)" }}>0{index + 1}</span><h3 className="h3">{item[0]}</h3><p className="mu">{item[1]}</p></article>)}</div><p className="p pricing-disclaimer">Pricing is scoped through a conversation; no fixed rates or savings are implied on this page.</p></section>
    <CtaBand />
  </>;
}

function ContactPage({ onSubmit, status, message }: { onSubmit: (event: FormEvent<HTMLFormElement>) => void; status: string; message: string }) {
  return <><PageIntro label="Contact" title={<>Start a <span className="hl">conversation.</span></>} lead="Tell us what you need to connect or understand across your supply network." />
    <section className="sec l con"><Frame label="Contact Limen"><div><p className="p">Share the systems, shipment flows, or operational questions in scope.</p><p className="p contact-note">A useful first conversation starts with your current workflow, the sources involved, and where context is missing.</p><p className="st2"><i className="dot" /><b>Discuss a network or integration</b></p></div>
      <div><h3 className="eb">Send an inquiry</h3><form onSubmit={onSubmit}><label className="sr-only" htmlFor="contact-name">Name</label><input id="contact-name" name="name" required placeholder="Name" autoComplete="name" /><label className="sr-only" htmlFor="contact-email">Work email</label><input id="contact-email" name="email" required type="email" placeholder="Work email" autoComplete="email" /><label className="sr-only" htmlFor="contact-company">Company</label><input id="contact-company" name="company" placeholder="Company" autoComplete="organization" /><label className="sr-only" htmlFor="contact-message">Message</label><textarea id="contact-message" name="message" rows={4} required placeholder="Which systems, shipments, or handoffs are in scope?" /><button className="btn" type="submit" disabled={status === "sending"}>{status === "sending" ? "Sending…" : "Send inquiry →"}</button><p className={`form-status ${status}`} role="status">{message}</p></form></div>
    </Frame></section></>;
}

function SiteFooter() {
  return <footer><div className="fg"><div><a className="logo" href="/" aria-label="Limen home" style={{ opacity: 1 }}><LimenLogo /></a><p className="p footer-description">Operational context across the systems behind global movement.</p></div>
    <div><span className="eb">Product</span><a href="/product/command">Limen Command</a><a href="/product/view">Limen View</a><a href="/product/insight">Limen Insight</a><a href="/product/predict">Limen Predict</a><a href="/product/connect">Limen Connect</a></div>
    <div><span className="eb">Explore</span><a href="/solutions">Solutions</a><a href="/resources">Resources</a><a href="/pricing">Pricing</a><a href="/company">Company</a><a href="/contact">Contact</a></div>
    <div><span className="eb">Company</span><a href="/company/about">About</a><a href="/company/team">Team</a><a href="/company/careers">Careers</a><a href="/contact">Start a conversation</a></div></div>
    <div className="lg"><span>© {new Date().getFullYear()} Limen</span><span>Privacy · Terms</span></div>
  </footer>;
}

export default function LimenSite({ initialPath = "" }: { initialPath?: string }) {
  const initialRoute = resolveRoute(initialPath);
  const [route, setRoute] = useState<Route>(initialRoute.route);
  const [routeDetail, setRouteDetail] = useState(initialRoute.detail);
  const [theme, setTheme] = useState("dark");
  const [navOpen, setNavOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(0);
  const [formStatus, setFormStatus] = useState("");
  const [formMessage, setFormMessage] = useState("");
  const raf = useRef(0);

  useEffect(() => {
    const readRoute = () => {
      const pathname = location.pathname.replace(/^\/+|\/+$/g, "");
      const hashPath = location.hash.replace(/^#\/?/, "").split("?")[0];
      const next = resolveRoute(pathname || hashPath);
      setRoute(next.route);
      setRouteDetail(next.detail);
      setNavOpen(false);
      window.scrollTo(0, 0);
      const pageTitle = next.route === "product-detail"
        ? products.find((product) => product.key === next.detail)?.name
        : next.route === "industry-detail"
          ? solutionCards.find((solution) => solution.slug === next.detail)?.title
          : next.route === "resource-detail"
            ? resourceCards.find((resource) => resource.slug === next.detail)?.title
            : ({ home: "Global Supply-Chain Infrastructure", product: "Product", "product-detail": "Product", solutions: "Solutions", "industry-detail": "Solutions", resources: "Resources", "resource-detail": "Resources", company: "Company", about: "About", team: "Team", careers: "Careers", pricing: "Pricing", contact: "Contact" } satisfies Record<Route, string>)[next.route];
      document.title = `Limen — ${pageTitle ?? "Supply Chain Infrastructure"}`;
      document.body.classList.remove("is-loaded");
      requestAnimationFrame(() => requestAnimationFrame(() => document.body.classList.add("is-loaded")));
    };
    const themePreference = (() => {
      try { return localStorage.getItem("lm-th"); } catch { return null; }
    })();
    setTheme(themePreference || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
    readRoute();
    addEventListener("hashchange", readRoute);
    return () => removeEventListener("hashchange", readRoute);
  }, []);

  useEffect(() => {
    document.documentElement.dataset.theme = theme;
    try { localStorage.setItem("lm-th", theme); } catch { /* Storage can be unavailable in private contexts. */ }
  }, [theme]);

  useEffect(() => {
    const observer = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("in");
        observer.unobserve(entry.target);
      }
    }), { rootMargin: "0px 0px -10% 0px" });
    document.querySelectorAll(".rv").forEach((element) => observer.observe(element));

    const tick = () => {
      cancelAnimationFrame(raf.current);
      raf.current = requestAnimationFrame(() => {
        const header = document.querySelector("#hd");
        header?.classList.toggle("active", window.scrollY > window.innerHeight * .05 || route !== "home");
        const benefits = document.querySelector<HTMLElement>("#benefits");
        const trackWindow = document.querySelector<HTMLElement>("#track-window");
        const track = document.querySelector<HTMLElement>("#track");
        const fill = document.querySelector<HTMLElement>("#benefits-fill");
        const counter = document.querySelector<HTMLElement>("#benefits-current");
        if (benefits && trackWindow && track) {
          const rect = benefits.getBoundingClientRect();
          const progress = Math.min(1, Math.max(0, -rect.top / (rect.height - window.innerHeight)));
          const travel = Math.max(0, track.scrollWidth - trackWindow.clientWidth);
          track.style.transform = `translate3d(${-travel * progress}px, 0, 0)`;
          if (fill) fill.style.width = `${progress * 100}%`;
          const center = trackWindow.getBoundingClientRect().left + trackWindow.clientWidth / 2;
          let activeIndex = 0;
          let nearestDistance = Infinity;
          track.querySelectorAll<HTMLElement>(".bc").forEach((card, index) => {
            const cardRect = card.getBoundingClientRect();
            const distance = Math.abs(cardRect.left + cardRect.width / 2 - center);
            const focus = Math.max(0, 1 - distance / Math.max(1, trackWindow.clientWidth * .72));
            card.style.setProperty("--card-focus", focus.toFixed(3));
            card.style.setProperty("--card-scale", (.96 + focus * .04).toFixed(3));
            card.style.setProperty("--card-lift", `${((1 - focus) * 8).toFixed(2)}px`);
            card.style.setProperty("--card-opacity", (.8 + focus * .2).toFixed(3));
            if (distance < nearestDistance) {
              nearestDistance = distance;
              activeIndex = index + 1;
            }
          });
          if (counter) counter.textContent = String(activeIndex).padStart(2, "0");
        }
      });
    };
    tick();
    addEventListener("scroll", tick, { passive: true });
    addEventListener("resize", tick);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(raf.current);
      removeEventListener("scroll", tick);
      removeEventListener("resize", tick);
    };
  }, [route, routeDetail]);

  async function submitContact(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);
    setFormStatus("sending");
    setFormMessage("");
    try {
      const apiUrl = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:4000";
      const response = await fetch(`${apiUrl}/api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: data.get("name"), email: data.get("email"), company: data.get("company"), message: data.get("message") }),
      });
      const result = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(typeof result.error === "string" ? result.error : "Message could not be sent.");
      form.reset();
      setFormStatus("sent");
      setFormMessage("Message received. A reply follows within one business day.");
    } catch (error) {
      setFormStatus("error");
      setFormMessage(error instanceof Error ? error.message : "The contact service is unavailable. Please try again later.");
    }
  }

  const productRoute = route === "product" || route === "product-detail";
  const solutionRoute = route === "solutions" || route === "industry-detail";
  const resourceRoute = route === "resources" || route === "resource-detail";
  const companyRoute = route === "company" || route === "about" || route === "team" || route === "careers";

  return (
    <>
      <header id="hd"><a className="logo" href="/" aria-label="Limen home"><LimenLogo /></a><nav id="nav" className={navOpen ? "open" : ""} aria-label="Main navigation"><a href="/product" className={productRoute ? "on" : ""}>Product</a><a href="/solutions" className={solutionRoute ? "on" : ""}>Solutions</a><a href="/resources" className={resourceRoute ? "on" : ""}>Resources</a><a href="/pricing" className={route === "pricing" ? "on" : ""}>Pricing</a><a href="/company" className={companyRoute ? "on" : ""}>Company</a><a href="/contact" className={route === "contact" ? "on" : ""}>Contact</a><button className="tg theme-toggle" type="button" onClick={() => setTheme(theme === "dark" ? "light" : "dark")} aria-label="Toggle light and dark mode" aria-pressed={theme === "dark"}>{theme === "dark" ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}</button></nav><button className="tg burger" type="button" onClick={() => setNavOpen(!navOpen)} aria-label="Toggle menu" aria-expanded={navOpen}>{navOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}</button></header>
      <main id="app" key={`${route}-${routeDetail}`}>
        {route === "home" && <HomePage selectedProduct={selectedProduct} setSelectedProduct={setSelectedProduct} />}
        {route === "product" && <ProductPage />}
        {route === "product-detail" && <ProductDetailPage slug={routeDetail} />}
        {route === "solutions" && <SolutionsPage />}
        {route === "industry-detail" && <IndustryDetailPage slug={routeDetail} />}
        {route === "resources" && <ResourcesPage />}
        {route === "resource-detail" && <ResourceDetailPage slug={routeDetail} />}
        {route === "company" && <CompanyPage />}
        {route === "about" && <AboutPage />}
        {route === "team" && <TeamPage />}
        {route === "careers" && <CareersPage />}
        {route === "pricing" && <PricingPage />}
        {route === "contact" && <ContactPage onSubmit={submitContact} status={formStatus} message={formMessage} />}
      </main>
      <div className="grid-light" aria-hidden="true" />
      <SiteFooter />
    </>
  );
}

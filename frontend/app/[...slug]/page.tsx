import type { Metadata } from "next";
import LimenSite from "../LimenSite";

type RoutePage = { title: string; description: string };
type RouteParams = { params: Promise<{ slug: string[] }> };

const routePages: Record<string, RoutePage> = {
  product: {
    title: "Supply Chain Operations Platform | Limen",
    description: "Connect shipment milestones, partner updates, analytics, forecasts, and workflows in one operational view without replacing systems of record.",
  },
  "product/view": {
    title: "Shipment Visibility and Exception Management | Limen View",
    description: "Trace shipment milestones to their source, follow movement across partners, and review missing, late, or conflicting events with Limen View.",
  },
  "product/insight": {
    title: "Supply Chain Analytics and Lane Performance | Limen Insight",
    description: "Compare lanes, carriers, and handoffs using shared event definitions, then trace performance patterns back to the shipment events behind them.",
  },
  "product/predict": {
    title: "Shipment Forecasting with Context | Limen Predict",
    description: "Review arrival estimates and anomaly signals alongside their source events, data freshness, and uncertainty.",
  },
  "product/connect": {
    title: "Supply Chain Integrations and Event Data | Limen Connect",
    description: "Connect ERP, WMS, TMS, carrier, and partner feeds through APIs, webhooks, EDI, or agreed file exchange while preserving source context.",
  },
  "product/command": {
    title: "Supply Chain Control Tower and Workflows | Limen Command",
    description: "Organize shipment, network, and alert information around operational roles, with event-linked review and handoffs.",
  },
  solutions: {
    title: "Supply Chain Visibility Solutions | Limen",
    description: "Explore approaches to connecting operational events across cold chain, customs, ports, warehouses, system integrations, and network performance.",
  },
  "solutions/cold-chain": {
    title: "Cold Chain Shipment Visibility | Limen",
    description: "Connect shipment, facility, and sensor events to review temperature-sensitive movements, handling milestones, and exceptions with source context.",
  },
  "solutions/customs-border": {
    title: "Customs and Border Shipment Visibility | Limen",
    description: "Follow arrival, inspection, release, and onward movement events across border handoffs while keeping timestamps and source systems visible.",
  },
  "solutions/port-rail": {
    title: "Port, Terminal, and Rail Visibility | Limen",
    description: "Relate booking, container, terminal, train, and shipment events to understand transfer points and downstream handoffs.",
  },
  "solutions/warehouse-operations": {
    title: "Warehouse and Shipment Operations | Limen",
    description: "Connect appointments, facility milestones, and transport updates so teams can review arrivals, holds, releases, and next handoffs.",
  },
  "solutions/systems-integration": {
    title: "Supply Chain Systems Integration | Limen",
    description: "Plan integrations across ERP, WMS, TMS, carrier, and partner feeds with explicit event mappings, ownership, monitoring, and source traceability.",
  },
  "solutions/network-performance": {
    title: "Supply Chain Network Performance Analysis | Limen",
    description: "Compare lanes and partners using consistent event definitions, inspect data coverage, and trace patterns back to operational handoffs.",
  },
  resources: {
    title: "Supply Chain Operations Guides and Briefings | Limen",
    description: "Practical guides for event quality, exception automation, shipment emissions data, routing variation, chain of custody, and integration planning.",
  },
  "resources/landed-cost-at-the-border": {
    title: "Reviewing Landed-Cost Exposure at the Border | Limen",
    description: "A practical framework for connecting border milestones, dwell events, charges, and supporting documents in a reviewable sequence.",
  },
  "resources/exception-automation": {
    title: "Exception Automation: Rules, Evidence, and Review | Limen",
    description: "A decision guide to selecting repeatable exception workflows, preserving evidence, and keeping high-impact decisions reviewable.",
  },
  "resources/shipment-emissions-data": {
    title: "Shipment-Level Emissions Data: Inputs and Assumptions | Limen",
    description: "Understand shipment emissions boundaries, activity inputs, emission factors, allocation choices, and data gaps before comparing estimates.",
  },
  "resources/routing-variation": {
    title: "How to Review Routing and Transit-Time Variation | Limen",
    description: "Separate route changes from event gaps by comparing planned legs, reported milestones, source freshness, and relevant operating conditions.",
  },
  "resources/chain-of-custody": {
    title: "Chain-of-Custody Data Across Supply Chains | Limen",
    description: "Build a reviewable sequence of shipment handoffs with source records, responsible parties, timestamps, and explicit data gaps.",
  },
  "resources/connecting-supply-systems": {
    title: "Connecting Supply Chain Systems: An Implementation Note | Limen",
    description: "A step-by-step integration pattern for mapping system owners, identifiers, event meanings, validation cases, and monitoring responsibilities.",
  },
  company: {
    title: "About Limen | Connected Supply Chain Operations",
    description: "Learn how Limen connects operational events across the systems, partners, and modes involved in supply chain movement.",
  },
  "company/about": {
    title: "About Limen | Supply Chain Infrastructure",
    description: "Limen focuses on traceable shipment events, clear source context, and accountable review across operational handoffs.",
  },
  "company/team": {
    title: "Limen Team and Working Principles",
    description: "Explore how product, engineering, data, integration, and operations perspectives shape connected supply chain workflows.",
  },
  "company/careers": {
    title: "Careers at Limen | Build Supply Chain Infrastructure",
    description: "Learn about the product, software, data, integration, and operations work behind Limen. Contact the team to ask about opportunities.",
  },
  pricing: {
    title: "Limen Pricing and Deployment Scope",
    description: "Understand how Limen pricing discussions account for connected systems, shipment activity, selected capabilities, implementation, and support.",
  },
  contact: {
    title: "Contact Limen | Discuss Your Supply Chain Workflow",
    description: "Talk with Limen about the shipment events, systems, partners, or operational handoffs you want to connect and understand.",
  },
};

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(routePages).map((path) => ({ slug: path.split("/") }));
}

export async function generateMetadata({ params }: RouteParams): Promise<Metadata> {
  const { slug } = await params;
  const page = routePages[slug.join("/")] ?? routePages.product;

  return {
    title: page.title,
    description: page.description,
    openGraph: {
      title: page.title,
      description: page.description,
      type: "website",
    },
  };
}

export default async function RoutePage({ params }: RouteParams) {
  const { slug } = await params;
  return <LimenSite initialPath={slug.join("/")} />;
}

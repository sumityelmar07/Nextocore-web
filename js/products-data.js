/**
 * Nextocore Proprietary Products Catalog
 * ---------------------------------------------------------------------------
 * Replace these flagship product entries with your actual Nextocore products
 * whenever you are ready. Each object controls both the product grid card
 * and the interactive Product Details modal.
 */
window.NEXTOCORE_PRODUCTS = [
  {
    id: "product-01",
    name: "NextoFlow CRM",
    category: "saas",
    categoryLabel: "SaaS Platform",
    status: "Flagship · Early Access",
    price: "From $29 / mo",
    tagline:
      "Streamlined client pipeline, automated onboarding, and unified billing built for fast-moving service teams.",
    description:
      "NextoFlow CRM unifies lead tracking, client onboarding portals, milestone approvals, and recurring invoicing into a single multi-tenant workspace built for high-velocity teams.",
    highlights: [
      "Multi-tenant cloud architecture with SSO",
      "Real-time deal & milestone tracking",
      "Automated invoicing & client portals"
    ],
    features: [
      "Role-based team permissions & audit logs",
      "REST & Webhook APIs for custom integrations",
      "99.9% uptime SLA with automated daily backups",
      "White-label client portal option"
    ],
    deployment: "Cloud SaaS or Private VPC",
    demoUrl: "#contact"
  },
  {
    id: "product-02",
    name: "CorePulse Ops",
    category: "devtools",
    categoryLabel: "Developer Tools",
    status: "v1.4 · Cloud & Self-Hosted",
    price: "From $49 / mo",
    tagline:
      "Lightweight uptime telemetry, deployment checks, and incident alerting for engineering teams.",
    description:
      "CorePulse Ops gives engineering teams sub-minute endpoint monitoring, release regression markers, and automated incident routing across Slack, webhooks, and status pages.",
    highlights: [
      "Sub-minute endpoint & API health probes",
      "CI/CD release markers & rollback alerts",
      "Zero-config Slack, Teams & webhook routing"
    ],
    features: [
      "Global edge health checks across regions",
      "SSL, DNS & domain expiry monitoring",
      "Clean status pages for external customers",
      "Prometheus & OpenTelemetry compatible"
    ],
    deployment: "Cloud Hosted or Self-Hosted Docker",
    demoUrl: "#contact"
  },
  {
    id: "product-03",
    name: "DeskGrid Suite",
    category: "suite",
    categoryLabel: "Business Suite",
    status: "Enterprise Ready",
    price: "Custom / License",
    tagline:
      "All-in-one operations workspace uniting inventory, team tasks, and analytics in one interface.",
    description:
      "DeskGrid Suite brings branch-level workflows, team permissions, operational tasks, and executive analytics together in a modular platform available as cloud SaaS or enterprise license.",
    highlights: [
      "Modular workspaces tailored to your workflow",
      "Exportable executive reports & CSV/PDF sync",
      "Mobile-ready interface for field & office teams"
    ],
    features: [
      "Granular branch & department access control",
      "Offline-resilient sync for mobile workflows",
      "Dedicated onboarding & migration toolkit",
      "Annual enterprise licensing & SLA support"
    ],
    deployment: "Cloud, Hybrid, or On-Premise",
    demoUrl: "#contact"
  }
];

type Flow = { label: string; nodes: string[] };
type Architecture = { note: string; flows: Flow[] };

const architectures: Record<string, Architecture> = {
  "PayGrid — Distributed Payment Engineering Sandbox": {
    note: "Local distributed sandbox architecture. The public browser simulation is independent of this backend and does not process real funds.",
    flows: [
      { label: "Transaction path", nodes: ["REST API · TypeScript", "PostgreSQL transaction · payment, ledger, audit, outbox"] },
      { label: "Asynchronous processing", nodes: ["Transactional outbox", "Publisher", "RabbitMQ", "Duplicate-safe consumer"] },
      { label: "Observability", nodes: ["Application metrics", "Prometheus", "Grafana"] },
      { label: "Public demo", nodes: ["Browser", "Synthetic payment simulation"] },
    ],
  },
  "Emergency Management System": {
    note: "Simplified view of documented application components and features; not a deployment topology.",
    flows: [
      { label: "Application and persistence", nodes: ["Next.js / React interface", "Application logic · TypeScript", "Prisma", "PostgreSQL"] },
      { label: "Emergency reporting", nodes: ["Report form", "File selection and upload confirmation"] },
      { label: "Location display", nodes: ["Geolocation data", "Interactive map markers"] },
      { label: "Notifications", nodes: ["Application notification integration", "Novu", "Email"] },
    ],
  },
  "Cloud-Based Inventory System": {
    note: "Serverless inventory application architecture.",
    flows: [
      { label: "Inventory requests", nodes: ["S3-hosted frontend", "API Gateway", "AWS Lambda · five functions", "DynamoDB"] },
      { label: "Delivery", nodes: ["GitHub Actions", "AWS deployment"] },
    ],
  },
  "Backend Inventory & Orders API": {
    note: "Project milestone architecture: food items use an in-memory store; categories and suppliers use Firestore.",
    flows: [
      { label: "Protected requests", nodes: ["API client", "Express / Firebase token validation", "Role-based authorization for writes", "Route handlers"] },
      { label: "Persistence", nodes: ["Category and supplier handlers", "Firestore"] },
      { label: "Food inventory", nodes: ["Food handlers", "In-memory store"] },
      { label: "Scheduled processing", nodes: ["node-cron", "Low-stock checks"] },
    ],
  },
  "Event Management Platform": {
    note: "Simplified authenticated full-stack request path.",
    flows: [
      { label: "Service management", nodes: ["React interface / Clerk token", "Express API", "Prisma", "PostgreSQL"] },
    ],
  },
};

export default function ProjectArchitecture({ title }: { title: string }) {
  const architecture = architectures[title];
  if (!architecture) return null;

  return (
    <details className="mt-6 rounded-2xl border border-yellow-300/20 bg-neutral-950 p-4" open>
      <summary className="cursor-pointer font-semibold text-yellow-300 focus-visible:outline-2 focus-visible:outline-yellow-300">System architecture</summary>
      <p className="mt-3 text-sm leading-relaxed text-neutral-300">{architecture.note}</p>
      <div className="mt-4 space-y-4">
        {architecture.flows.map((flow) => (
          <div key={flow.label} className="rounded-xl border border-white/10 p-3">
            <h5 className="mb-3 text-xs font-semibold uppercase tracking-wide text-neutral-400">{flow.label}</h5>
            <ol className="flex flex-col items-stretch gap-2 sm:flex-row sm:flex-wrap sm:items-center">
              {flow.nodes.map((node, index) => (
                <li key={node} className="flex flex-col items-stretch gap-2 sm:flex-row sm:items-center">
                  {index > 0 && <span aria-hidden="true" className="text-center text-yellow-300"><span className="sm:hidden">↓</span><span className="hidden sm:inline">→</span></span>}
                  <span className="rounded-lg border border-yellow-300/20 bg-yellow-300/5 px-3 py-2 text-center text-xs leading-relaxed text-neutral-100">{node}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}
      </div>
    </details>
  );
}

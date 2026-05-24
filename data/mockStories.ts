import type { Dossier } from "@/schemas/dossier";

export const mockStories: Dossier[] = [
  {
    id: "grid-optimization-federal-southwest",
    headline: "Federal Grid AI Pilot Cuts Peak Outages Across the Southwest",
    subtitle: "A two-state predictive maintenance trial reported sharper response times during early heat waves.",
    category: "Energy Infrastructure",
    date: "2026-05-18",
    readingTime: "9 min",
    confidence: 0.82,
    tldr: "A federal AI pilot helped utilities anticipate transformer stress before failures, reducing short-duration outages during an unusually warm start to summer.",
    simpleExplanation:
      "Utilities used machine learning to forecast where equipment was likely to fail. Crews fixed priority components earlier, so fewer neighborhoods lost power.",
    situationalAnalysis:
      "The pilot combined smart meter telemetry, weather forecasts, and transformer load history. Participating operators shifted maintenance schedules toward predicted risk windows, especially in exurban growth corridors where demand volatility is rising.",
    strategicAssessment:
      "The pilot suggests AI-enabled grid operations can raise reliability without immediate large-scale capital replacement. The constraint is data standardization across utility territories; interoperability may become the decisive policy bottleneck.",
    perspectives: [
      {
        stakeholder: "Regional Utility Operators",
        stance: "Cautiously supportive",
        rationale: "Operational gains are tangible, but teams want clear liability rules when model output conflicts with field judgment."
      },
      {
        stakeholder: "State Regulators",
        stance: "Supportive with guardrails",
        rationale: "Regulators favor measurable reliability improvements but seek transparent audit trails for algorithmic decisions."
      },
      {
        stakeholder: "Consumer Advocates",
        stance: "Conditionally optimistic",
        rationale: "Fewer outages are positive, but concerns remain about whether cost savings will be passed to ratepayers."
      }
    ],
    facts: [
      {
        statement: "Pilot utilities reported a 17% reduction in peak-hour outage incidents versus the same period last year.",
        sourceLabel: "DOE pilot briefing",
        sourceUrl: "https://example.org/doe-grid-briefing"
      },
      {
        statement: "Average dispatch-to-repair time fell by 22 minutes in high-risk zones.",
        sourceLabel: "Regional operations memo",
        sourceUrl: "https://example.org/ops-memo"
      }
    ],
    claims: [
      {
        statement: "The approach can delay major transformer replacement cycles by up to 18 months.",
        attributedTo: "Pilot engineering consortium",
        verificationStatus: "partially_verified"
      },
      {
        statement: "AI forecasting removed nearly all weather-related service interruptions.",
        attributedTo: "Industry spokesperson",
        verificationStatus: "contested"
      }
    ],
    blindSpots: [
      {
        risk: "Model drift under unprecedented weather patterns",
        whyItMatters: "Extreme conditions outside historical ranges can degrade prediction reliability when it is most needed."
      },
      {
        risk: "Rural telemetry gaps",
        whyItMatters: "Sparse sensors in remote areas may lead to uneven reliability outcomes between urban and rural communities."
      }
    ],
    stakeholderImpact: [
      {
        stakeholder: "Households in heat-prone suburbs",
        impact: "Shorter outages and fewer emergency cooling disruptions",
        timeHorizon: "immediate"
      },
      {
        stakeholder: "Utility capital planners",
        impact: "Potential reprioritization from replacement-heavy to predictive maintenance budgets",
        timeHorizon: "near_term"
      },
      {
        stakeholder: "Grid technology vendors",
        impact: "Higher demand for interoperable forecasting and monitoring products",
        timeHorizon: "long_term"
      }
    ],
    timeline: [
      {
        date: "2025-11-03",
        event: "Pilot funding approved",
        significance: "Enabled cross-state procurement and data-sharing framework."
      },
      {
        date: "2026-02-14",
        event: "Predictive dispatch module deployed",
        significance: "Introduced risk-scored maintenance scheduling."
      },
      {
        date: "2026-05-18",
        event: "First seasonal performance report released",
        significance: "Documented reliability improvements during early heat conditions."
      }
    ],
    historicalContext:
      "After repeated heat-driven outages from 2021 to 2024, state commissions pushed utilities to modernize operations. Earlier digitization efforts improved visibility but lacked actionable forecasting.",
    sources: [
      {
        title: "Southwest Grid Reliability Pilot: Interim Results",
        publisher: "U.S. Department of Energy",
        url: "https://example.org/doe-grid-briefing",
        publicationDate: "2026-05-18"
      },
      {
        title: "Operational Readiness Note Q2",
        publisher: "Interstate Utility Working Group",
        url: "https://example.org/ops-memo",
        publicationDate: "2026-05-16"
      }
    ],
    confidenceAssessment: {
      score: 0.82,
      rationale:
        "Multiple operational datasets align on outage and response-time improvements, but long-cycle asset deferral claims need more longitudinal evidence.",
      dataQuality: "medium",
      keyUncertainties: [
        "Performance during extreme multi-day heat events",
        "Transferability to lower-instrumented rural grids"
      ]
    }
  },
  {
    id: "asia-shipping-insurance-repricing",
    headline: "Maritime Insurers Reprice Asia-Europe Routes After Chokepoint Disruptions",
    subtitle: "Premium shifts are forcing exporters to rebalance inventory and routing strategy ahead of holiday demand cycles.",
    category: "Global Trade",
    date: "2026-05-20",
    readingTime: "11 min",
    confidence: 0.78,
    tldr: "Insurance repricing on key sea corridors increased logistics uncertainty, prompting firms to diversify routes and increase buffer stock in destination markets.",
    simpleExplanation:
      "Shipping through riskier routes now costs more to insure. Businesses are paying extra, rerouting shipments, or holding more inventory so stores do not run out of products.",
    situationalAnalysis:
      "Underwriters widened war-risk and delay-related premium bands after repeated transit interruptions near major chokepoints. Freight forwarders report selective rerouting to longer but more predictable paths, while large retailers are accelerating regional warehousing commitments.",
    strategicAssessment:
      "Persistent insurance volatility acts as a hidden tariff on global commerce. Firms with strong working capital can absorb inventory buffering, while smaller exporters face margin compression and may lose shelf access in high-demand markets.",
    perspectives: [
      {
        stakeholder: "Marine Insurers",
        stance: "Defensive pricing posture",
        rationale: "Insurers are signaling uncertainty around incident frequency and cumulative claims exposure."
      },
      {
        stakeholder: "Large Retail Importers",
        stance: "Adapt and hedge",
        rationale: "Scale buyers are using multi-route contracts and forward inventory to preserve seasonal availability."
      },
      {
        stakeholder: "SME Exporters",
        stance: "High concern",
        rationale: "Smaller firms have limited ability to pre-finance longer transit times and higher insurance costs."
      }
    ],
    facts: [
      {
        statement: "Average quoted insurance premiums on selected Asia-Europe lanes rose between 14% and 28% month-over-month.",
        sourceLabel: "Broker pricing survey",
        sourceUrl: "https://example.org/broker-survey"
      },
      {
        statement: "Two major forwarding networks added optional southern reroute packages with 6-10 extra transit days.",
        sourceLabel: "Forwarder bulletin",
        sourceUrl: "https://example.org/forwarder-bulletin"
      }
    ],
    claims: [
      {
        statement: "Premium normalization is likely by late Q3 if incident rates stabilize.",
        attributedTo: "Lloyd's market analyst",
        verificationStatus: "unverified"
      },
      {
        statement: "Rerouting has already prevented major holiday inventory gaps.",
        attributedTo: "Retail consortium note",
        verificationStatus: "partially_verified"
      }
    ],
    blindSpots: [
      {
        risk: "Secondary port congestion",
        whyItMatters: "Diversion to alternate ports can shift disruption rather than reduce it, creating hidden delays."
      },
      {
        risk: "Currency volatility interaction",
        whyItMatters: "Freight and insurance repricing combined with exchange-rate movement can magnify landed-cost uncertainty."
      }
    ],
    stakeholderImpact: [
      {
        stakeholder: "European retailers",
        impact: "Higher carrying costs from advance stock positioning",
        timeHorizon: "near_term"
      },
      {
        stakeholder: "Asian contract manufacturers",
        impact: "Pressure to offer flexible shipping terms to retain buyers",
        timeHorizon: "immediate"
      },
      {
        stakeholder: "Consumers",
        impact: "Potential price increases and reduced assortment in value segments",
        timeHorizon: "long_term"
      }
    ],
    timeline: [
      {
        date: "2026-03-29",
        event: "Series of transit disruptions intensifies",
        significance: "Triggered immediate reassessment of corridor risk models."
      },
      {
        date: "2026-04-22",
        event: "Underwriters issue updated premium guidance",
        significance: "Expanded premium bands for delay and conflict exposure."
      },
      {
        date: "2026-05-20",
        event: "Exporters publish Q2 adaptation playbooks",
        significance: "Formalized rerouting and inventory-buffer strategies."
      }
    ],
    historicalContext:
      "Global supply chains have repeatedly shifted between just-in-time and resilience-first strategies since the early 2020s. Insurance pricing has become a faster-moving signal than freight index changes in many corridors.",
    sources: [
      {
        title: "Asia-Europe Marine Risk Pricing Snapshot",
        publisher: "International Marine Broker Council",
        url: "https://example.org/broker-survey",
        publicationDate: "2026-05-19"
      },
      {
        title: "Route Reliability Update: Spring 2026",
        publisher: "Global Forwarding Alliance",
        url: "https://example.org/forwarder-bulletin",
        publicationDate: "2026-05-17"
      }
    ],
    confidenceAssessment: {
      score: 0.78,
      rationale:
        "Price and routing changes are consistently reported across brokers and forwarders, but forward-looking normalization timelines remain speculative.",
      dataQuality: "medium",
      keyUncertainties: [
        "Duration of chokepoint instability",
        "How quickly secondary routes absorb redirected volume"
      ]
    }
  }
];

export function getStoryById(id: string): Dossier | undefined {
  return mockStories.find((story) => story.id === id);
}

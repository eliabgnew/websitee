# Blueprint for Compiling and Publishing a 1000+ AI Tools Dataset for Creed Automations

## Executive Overview and Objectives

Creed Automations intends to publish a comprehensive, deduplicated, and categorized dataset of 1000+ artificial intelligence tools that spans commercial software-as-a-service (SaaS), open-source projects, and hybrids that host code while offering managed services. The dataset will be delivered as a single TypeScript export comprising a normalized schema, consistent categorization, and provenance-aware metadata, alongside utilities for search, filtering, validation, and analytics. The immediate outcome is a robust foundation for the Creed Automations website that makes discovery reliable and governance transparent.

The dataset scope aligns with the way practitioners actually evaluate tools: by capability (e.g., natural language processing, generative content, MLOps), by function (e.g., marketing, sales, support), and by sector (e.g., healthcare, finance, legal). It integrates evidence from general-purpose directories for scale, launch platforms for adoption signals, open-source repositories for engineering depth, and startup databases for company-level enrichment. This multi-source approach ensures coverage while allowing confidence scoring and maintenance routines to keep the catalog current and trustworthy over time.[^1][^2][^3][^4][^36][^38][^43]

Success will be measured by:
- Coverage: surpassing 1000 unique tools across the Core (6), Extended (10), and Specialized (10) categories with minimal overlap.
- Quality: normalized descriptions, consistent categories/subcategories, clean URLs, pricing normalization, and completeness checks.
- Deduplication: canonicalization of names and links with deterministic and fuzzy record linkage to reduce duplicates across sources.
- Governance: taxonomy and crosswalk adherence, provenance capture, confidence scoring, and scheduled refresh cycles.

Deliverables:
- A single TypeScript dataset export with consolidated utilities (search, filters, analytics, validation).
- Category quotas enforced at build time; structured exports by category and by criteria.
- Audit-ready provenance, source snapshots, and field-level mapping templates.

## Source Landscape and Coverage Strategy

The discovery landscape for AI tools is diverse. Each source contributes distinct fields and access modalities that must be normalized into a common schema. General-purpose directories offer scale; launch platforms provide community signals; open-source repositories expose engineering-focused metadata; and startup databases add company-level context. A well-governed consolidation relies on robust field mapping, deduplication, and provenance-aware merging.

To illustrate the mix of sources and typical fields, the following table summarizes the source typology and access methods.

Table 1. Source typology and coverage overview

| Category | Representative Sources | Coverage Breadth | Primary Access Method | Typical Data Fields |
|---|---|---|---|---|
| General directories | Toolify; Futurepedia; TAAFT | Multi‑thousand tools; broad categories | Web UI; scraping (if permitted); indirect datasets | Name, description, category, pricing/plan, website link, source tags |
| Aggregators/curated lists | best‑of‑ai/ai‑directories; AI Tools Directory | Meta‑coverage of directories and tools | Web UI; direct lists | Directory index entries; links to tool pages |
| Launch platforms | Product Hunt (AI software, topics) | High variety; daily launches | Official GraphQL API; web UI; scrapers | Name, tagline, category, media, pricing links, votes |
| Open‑source repos | GitHub topics/trending; awesome lists | Broad OSS projects and tools | Web UI; scraping; RSS feeds | Repo name, description, stars, topics, license, GitHub URL |
| Startup databases | Y Combinator; Crunchbase hubs; YCDB | Company-centric; AI companies and funding | Web UI; APIs; datasets | Company profile, industry tags, funding rounds, website |
| Research reports/datasets | AI Index; State of AI; Kaggle/Mendeley/data.gov | Contextual datasets; curated tool lists | Reports; downloadable datasets | Tool entries with variable schema; survey responses; metadata |

The main integration challenge is heterogeneity. Directory categories are granular, launch platforms use platform-specific taxonomies, and GitHub topics are free-form. Merging requires crosswalks and controlled tags, especially when multi-modal tools straddle categories (e.g., video generation across design and video categories). Open-source entries should be clearly separated from SaaS tools to avoid conflating repositories with hosted products, while allowing cross-listing when a project provides both code and a service.[^26][^12][^17]

### General-purpose directories

General directories are the backbone for coverage due to breadth and frequent updates.

- Toolify lists 27,112 tools across 459 categories. Access is via the web, with category navigation and typical fields including name, description, category tags, and pricing/plan where available. Snapshotting counts by date is recommended.[^1][^6]
- Futurepedia operates a ten-category taxonomy and exposes category pages. Reported counts vary (e.g., 2,539 vs. 5,326), underscoring the need for date-stamped captures and category-based sampling.[^4][^3][^5][^10]
- TAAFT is a comprehensive directory with claims of large scale and provides tool listings with tags and links; an external Kaggle dataset compiled from TAAFT offers an alternative ingestion path for schema参考.[^2][^7][^33]

Table 2. Directory-specific catalog snapshot

| Source | Total Tools (cited) | Top‑Level Categories | Access Method | Typical Fields | Notes/Out‑of‑Date Flags |
|---|---|---|---|---|---|
| Toolify | 27,112 | 459 | Web UI; scraping | Name, description, category, pricing/plan, website link | Dynamic counts; snapshot by date |
| Futurepedia | 2,539 (site); 5,326 (study) | 10 | Web UI; category pages | Name, description, category, pricing, website link | Variance across sources/time |
| TAAFT | 27,728 (citation) | Broad tags | Web UI; Kaggle dataset | Name, description, tags, website link | Confirm via date-stamped snapshot |
| AI Tools Directory | Not specified here | Curated categories | Web UI | Name, description, category, link | Supplemental aggregator |

These directories will provide the scale required to surpass 1000 tools. Overlap across them is expected, and deduping workflows must reconcile name variants and canonical URLs.

### Launch platforms and product discovery

Product Hunt adds structured launch metadata and community signals. Categories such as AI software, AI databases, AI infrastructure, and AI sales tools provide function-oriented discovery. GraphQL queries can retrieve posts, collections, and related entities, and web UI browsing offers manual sampling. Third‑party scrapers are available but must be used compliantly.[^11][^12][^13][^14][^15][^51][^16]

Table 3. Product Hunt AI‑relevant categories and access methods

| Category/Topic | Access Method (API/Web) | Field Availability (typical) |
|---|---|---|
| AI software | API and web | Name, tagline, description, category, media, pricing links, votes |
| AI databases | API and web | Name, description, category, votes, pricing links |
| AI infrastructure | API and web | Name, description, category, votes, pricing links |
| AI sales tools | API and web | Name, description, category, votes, pricing links |
| Artificial Intelligence topic | API and web | Aggregated AI items; metadata and votes |
| Yearly leaderboard | Web | Rank, category winners, metadata |

Product Hunt entries often duplicate tools listed in directories but bring valuable launch context and engagement metrics.

### Open‑source repositories and lists

Open-source discovery is anchored in GitHub topics, trending pages, and curated “awesome” lists. The lack of an official trending API necessitates scraping or proxy approaches; curated lists provide structured aggregations for sampling. OSS Insight’s explorer augments discovery with natural-language to SQL analytics.[^17][^18][^19][^20][^21][^22][^23][^24][^25][^48]

Table 4. Curated open-source lists and topics

| Repo/List | Scope | Update Cadence (indicative) | Typical Fields |
|---|---|---|---|
| mahseema/awesome‑ai‑tools | Generative AI and LLMs; tool catalog | Community-driven; PRs | Name, description, categories, links |
| nanogiants/awesome‑ai‑tools | Business-oriented AI tools | Community-driven | Name, description, categories, links |
| steven2358/awesome‑generative‑ai | Generative AI projects/services | Community-driven | Name, description, categories, links |
| eudk/awesome‑ai‑tools | Education, media, chatbots, etc. | Community-driven | Name, description, categories, links |
| re50urces/Awesome‑AI | Conversational AI, search, writing, video | Community-driven | Name, description, categories, links |
| github.com/topics/ai‑tools | Topic index | Dynamic | Repo metadata |

Open-source projects should be tagged distinctly and cross-listed when they also provide hosted services. This separation preserves clarity while enabling discovery across engineering and product audiences.

### Startup and industry databases

Startup databases map products to companies, funding histories, and industry tags.

- Y Combinator directory and YCDB provide company-centric profiles and batch data; a Kaggle dataset compiles the YC directory for offline analysis.[^36][^37][^39][^41]
- Crunchbase hubs for AI and database startups expose investment activity and organizational metadata; comparative guidance is available from industry surveys.[^38][^35][^42]

Table 5. Startup databases: fields and coverage

| Source | Scope | Access Method | Key Fields (Company‑centric) |
|---|---|---|---|
| Y Combinator directory | YC-funded companies | Web; public | Company name, batch, industry tags, description, website |
| YCDB | Comprehensive YC database | Web | Company profile, batch, tags, website |
| YC directory dataset (Kaggle) | Offline compiled directory | Dataset download | Company name, batch, industry, metadata |
| Crunchbase AI startups hub | AI startups | Web; API (commercial) | Company profile, funding rounds, industry tags, website |
| Database startups hub | Database/infrastructure companies | Web | Company profile, funding, tags, website |
| Exploding Topics overview | Survey of startup databases | Web | Comparative coverage and guidance |

These sources help distinguish products from companies and enrich entries with organizational and funding metadata.

### Research reports and datasets

Contextual reports provide macro-level validation and taxonomy alignment. Stanford’s Artificial Intelligence Index 2025 and the State of AI Report frame adoption and market developments; Kaggle datasets and Mendeley surveys offer tool lists and usage insights; government catalogs supply domain-specific datasets.[^43][^44][^33][^34][^40][^45]

Table 6. Research reports and datasets

| Source | Dataset/Report | Fields/Schema (high‑level) | Relevance |
|---|---|---|---|
| Stanford HAI | AI Index 2025 (report) | Adoption, market metrics, trends | Landscape context |
| State of AI | State of AI Report | Narrative + data highlights | Macro framing |
| Kaggle | AI Tools Data (from TAAFT) | Tool name, description, tags, link | External schema for TAAFT |
| Mendeley Data | Generative AI tools (survey) | Survey responses; usage | Human-centric validation |
| Data.gov | AI‑tagged datasets | Metadata, tags, description | Domain datasets |
| OSS Insight | GitHub Data Explorer | SQL queries; repo metrics | OSS exploration |

These references support enrichment, validation, and governance overlays rather than raw listing counts.

## Category Model and Crosswalk

Creed Automations’ category model aligns the requested site taxonomy with a modality- and capability-centric taxonomy anchored in trustworthy AI attributes and lifecycle controls. The goal is a canonical schema that is mutually exclusive at the primary category level yet collectively exhaustive via subcategories and cross-lists.

Primary categories:
- Natural Language Processing (NLP)
- Computer Vision
- Audio, Voice, and Speech
- Generative AI (Text, Code, Image, Audio, Video)
- Data Science and Machine Learning
- MLOps and Model Operations
- Knowledge Management and Search
- Automation and Workflow Orchestration
- Robotics and Edge AI
- Security and Privacy for AI
- Governance, Risk, and Compliance (GRC) for AI
- Business Intelligence and Analytics
- Education and Learning Technologies
- Marketing, Sales, and Customer Experience
- Healthcare and Life Sciences
- Finance and FinTech
- Legal and Contract Intelligence
- Research and Knowledge Discovery
- IT, DevOps, and Infrastructure
- Cross‑Cutting Capabilities

This structure emphasizes modality and lifecycle while mapping enterprise functions and sectors through controlled tags and cross-lists, consistent with guidance from the National Institute of Standards and Technology (NIST) Artificial Intelligence Risk Management Framework (AI RMF) and sectoral taxonomy work by the Organisation for Economic Co-operation and Development (OECD).[^2][^4][^6]

To make the mapping concrete, the following crosswalk aligns the requested site categories to the taxonomy categories and clarifies typical subcategories and tags.

Table 7. Crosswalk: Requested site categories to taxonomy categories and tags

| Requested Site Category | Primary Taxonomy Category | Typical Subcategories | Common Cross‑Tags |
|---|---|---|---|
| Chatbots & Conversational AI | NLP; Cross‑Cutting Capabilities | QA assistants; LLMs | Launch metadata (votes) |
| Design & Graphics | Generative AI; Computer Vision | Image generation; OCR | Creative tags |
| Video Production | Generative AI | Video generation; editing | CV tags for analytics |
| Writing & Content | NLP; Generative AI | Summarization; text generation | Marketing tags |
| Marketing Automation | Marketing, Sales, and Customer Experience | Journey optimization; personalization | SEO/SEM tags |
| Productivity Tools | Automation and Workflow Orchestration | Agentic workflows; iPaaS | IT ops tags |
| Business & Finance | Finance and FinTech; BI & Analytics | Fraud detection; FP&A | Compliance tags |
| Healthcare & Life Sciences | Healthcare and Life Sciences; Security; GRC | Clinical decision support; imaging AI | Privacy‑enhanced |
| Education & Learning | Education and Learning Technologies | Adaptive learning; tutors | Content generation |
| Developer Tools | IT, DevOps, and Infrastructure; MLOps | AIOps; TEVV | Dev community signals |
| Data Science & Analytics | Data Science & ML; BI & Analytics | AutoML; visualization | Model lifecycle tags |
| Social Media | Marketing, Sales, and CX | Social analytics; scheduling | SEO/SEM tags |
| SEO & Search | Knowledge Mgmt & Search; Marketing | Semantic search; content optimization | Marketing tags |
| Customer Support | Marketing, Sales, and CX; NLP | Chatbots; agent assist | BI analytics |
| Sales & CRM | Marketing, Sales, and CX | Lead scoring; CRM AI | Marketing automation |
| Legal & Compliance | Legal & Contract Intelligence; GRC | Contract analysis; e‑discovery | Security & Privacy |
| Research & Academia | Research & Knowledge Discovery; NLP | Literature discovery; summarization | Knowledge graphs |
| Creative Arts | Generative AI | Image/audio/video generation | Design tags |
| Security & Privacy | Security & Privacy for AI; GRC | Red teaming; DSPM | Compliance monitoring |
| Manufacturing & Industrial | Robotics & Edge AI; Automation | Predictive maintenance; simulation | Sector‑specific |
| Transportation & Logistics | Automation & Orchestration; IT ops | Route optimization; demand forecasting | Supply chain tags |
| Entertainment & Gaming | Generative AI; NLP | Procedural content; NPC behavior | Creative tags |
| Agriculture & Environment | Computer Vision; Automation | Crop monitoring; precision agriculture | Sector‑specific |
| Real Estate | Marketing, Sales, and CX; BI | Property analytics; listing optimization | Compliance notes |
| Food & Beverage | Automation & Orchestration; BI | Demand forecasting; operations optimization | Sector‑specific |
| Sports & Fitness | BI & Analytics; Automation | Performance analytics; scheduling | Privacy considerations |

This crosswalk enforces mutual exclusivity at the primary category level (by dominant capability) while enabling 0–3 cross-lists based on modality and function. Tags capture sector and governance overlays for risk-aware navigation and filtering.[^2][^6]

## Data Model and TypeScript Interfaces

A normalized schema is essential for cross-source comparability and downstream analytics.

Canonical fields:
- name (string)
- description (text; normalized and cleaned)
- category (primary category; standardized via crosswalk)
- subcategory (controlled vocabulary per primary category)
- pricing (string; normalized to canonical tiers: free, freemium, paid, trial)
- website_url (canonicalized)
- source (origin reference)
- source_url (provenance page or dataset)
- tags (array of strings; source tags preserved for audit)
- provenance (free text; e.g., “Toolify category page; captured 2025‑10‑30”)
- last_seen_at (timestamp)

Optional enrichment:
- foundedYear, headquarters, employees (if reliably available)
- votes (launch platform), stars (OSS repos)
- logo_url (optional; recommend standardizing to Clearbit for consistency)

Normalization rules:
- URL canonicalization: enforce https, remove tracking parameters, resolve redirects, strip trailing slashes.
- Case folding and whitespace normalization for names/descriptions.
- Language detection and English normalization; defer translation to enrichment.
- Pricing normalization: map to canonical tiers based on keywords and signals.

Table 8. Field-level mapping template

| Source Field | Canonical Field | Transform Rules |
|---|---|---|
| Tool name / title | name | Trim; case fold; remove special characters; keep original in source_name |
| Tagline / short description | description | Merge with long description; strip marketing noise |
| Category / tag | category/subcategory | Map via crosswalk; preserve raw tags |
| Price / plan | pricing | Tokenize; map to tiers; if unclear, leave null with notes |
| Official website URL | website_url | Canonicalize https; remove tracking; resolve redirects |
| Source reference | source/source_url | Capture origin; link to specific page for provenance |
| Votes / ranking (Product Hunt) | votes/rank | Retain as optional metrics; not in canonical schema |
| Stars (GitHub) | stars | Retain as repo metric; separate from SaaS schema |

The schema should be versioned and governed. Changes to categories, tags, and normalization rules must be documented and audited.[^12][^1][^4][^2]

## Deduplication, Canonicalization, and Confidence Scoring

Deduplication integrates deterministic and fuzzy methods across heterogeneous sources.

Deterministic deduplication:
- Exact name matches combined with normalized website_url.
- URL equivalence: detect parameterized variants, www vs non‑www, and HTTP→HTTPS.

Fuzzy matching:
- Name similarity (Levenshtein or token-set) and description similarity.
- Record linkage: probabilistic scoring across name, domain, description, and tags.
- Threshold-based merges with manual review for borderline cases.

Confidence scoring:
- Base score by source reliability (e.g., official site, recognized aggregator, Product Hunt).
- Freshness penalty for older last_seen_at.
- Completeness bonus for fields present (pricing, description, tags).
- Corroboration bonus when multiple sources reference the same tool.

Table 9. Deduplication and confidence scoring rules

| Rule Type | Signal | Threshold | Action |
|---|---|---|---|
| Deterministic | name + canonical URL match | Exact | Merge; highest completeness |
| Deterministic | URL equivalence | Domain match after canonicalization | Merge; annotate redirects |
| Fuzzy | Name similarity | ≥ 0.9 (normalized) | Candidate; manual review if description differs |
| Fuzzy | Description similarity | ≥ 0.7 | Candidate; raise confidence if corroborated |
| Linkage | Domain + description overlap | ≥ 0.6 | Candidate; verify tags |
| Confidence | Source reliability | Toolify/TAAFT/Futurepedia/PH base weights | Set base score |
| Confidence | Freshness | last_seen_at within 90 days | No penalty; older → decay |
| Confidence | Completeness | Required fields present | Bonus points |
| Confidence | Corroboration | ≥ 2 sources | Bonus points |

Audit trails must capture merge decisions and score components for reproducibility.

## Access Methods and Technical Ingestion Plan

Access modalities vary and must reflect capability and compliance.

- Product Hunt: Use the official GraphQL API for structured ingestion; paginate and respect rate limits. Where API coverage is insufficient, consider third‑party actors and scrapers; observe terms of service.[^12][^14][^15][^50][^51]
- GitHub: Implement scraping for trending repositories because no official trending API exists; augment with topic filters and curated lists. Use OSS Insight for exploratory analysis. Respect robots directives and avoid excessive request rates.[^24][^17][^18][^19][^20][^21][^22][^23][^25][^48]
- Directories and aggregators: Ingest via web pages; automate pagination; parse structured fields; snapshot counts by date; handle CAPTCHAs and anti‑bot policies; cache responses.

Quality controls:
- Schema validation against canonical fields.
- Duplicate detection using deterministic and fuzzy methods.
- Error handling for partial fetches and page structure changes.
- Snapshot each run with counts and timestamps for auditability.

Table 10. Access method matrix

| Source | Preferred Access | Auth | Pagination | Rate Limits | Reliability Notes |
|---|---|---|---|---|---|
| Product Hunt | GraphQL API | Token | Cursor‑based | Documented | High reliability; stable schema |
| Product Hunt (scraper) | Apify/ScraperAPI | N/A | Actor‑based | Provider‑based | Use as fallback; monitor compliance |
| GitHub trending | Scrape | N/A | Page‑based | Implicit | No official API; dynamic page |
| GitHub topics/lists | Web UI; scraping | N/A | Page‑based | Implicit | Stable content; community‑maintained |
| Directories | Web UI; scraping | N/A | Category pagination | Implicit | Dynamic counts; snapshot and cache |

Compliance: Review robots directives and terms; prefer official APIs; throttle and cache; limit load.

## Quality Assurance, Validation, and Governance

Quality assurance combines automated validation with editorial oversight.

Validation checks:
- Required fields present (name, description, category, pricing, website_url).
- URL format and canonicalization.
- Category membership compliance with crosswalk rules.
- Subcategory consistency within primary category definitions.
- Tag hygiene and de‑duplication.
- Deduplication audit: duplicate IDs, merged records reviewed.

Governance operations:
- Taxonomy owner maintains canonical definitions and approves changes.
- Domain stewards validate category assignments and crosswalks.
- Editors manage metadata quality and imports/exports.
- QA auditors run checklists and remediation tracking.

Table 11. QA checklist

| Check | Description | Pass/Fail Criteria |
|---|---|---|
| Required fields | Name, description, category, pricing, website_url | 100% completion |
| URL canonicalization | HTTPS, no tracking params, redirects resolved | All links canonical |
| Category compliance | Primary category aligns with crosswalk | No misalignment |
| Subcategory consistency | Subcategory valid within primary category | 100% valid |
| Tag hygiene | Controlled vocab; no duplicates | Clean tags |
| Deduplication audit | No duplicate IDs after merge | Unique IDs |
| Freshness | last_seen_at recent | ≤ 90 days preferred |

![Trustworthy AI attributes from NIST AI RMF](https://nvlpubs.nist.gov/nistpubs/ai/nist.ai.100-1.pdf)

![OECD sectoral AI intensity overview](https://www.oecd.org/content/dam/oecd/en/publications/reports/2024/12/a-sectoral-taxonomy-of-ai-intensity_c2baae71/1f6377b5-en.pdf)

These frameworks inform trustworthiness attributes and lifecycle overlays, reinforcing risk-aware categorization and governance controls.[^1][^2][^4][^6]

## Compliance, Risks, and Maintenance

Risks:
- Data volatility: directory counts and page structures change; snapshots required.
- Licensing and terms: adhere to robots directives and terms; prefer official APIs and datasets.
- Rate limits and anti‑bot measures: implement polite crawling, throttling, caching.
- Category drift: taxonomy changes necessitate crosswalk updates and versioned releases.

Maintenance plan:
- Monthly refresh for directories; weekly for Product Hunt; quarterly for curated lists and startup databases.
- Deduplication audits and confidence recomputation after each ingestion.
- Change logs and release notes for taxonomy updates and ingestion runs.
- Deprecation policies for categories/tags with migration paths.

Table 12. Maintenance schedule and responsibilities

| Source | Refresh Cadence | Owner | Notes |
|---|---|---|---|
| Toolify, Futurepedia, TAAFT | Monthly | Data Ops | Snapshot counts; cache responses |
| Product Hunt | Weekly | Platform Team | GraphQL pagination; rate limits |
| GitHub lists/topics | Monthly | OSS Curator | Topic sampling; curated lists |
| Startup databases | Quarterly | Research Lead | Company metadata enrichment |
| Taxonomy updates | Quarterly | Taxonomy Owner | Versioned releases; crosswalk updates |

Macro trends and adoption signals guide prioritization and refresh frequency.[^43][^1][^2][^12]

## Publication and Export Plan (TypeScript)

Dataset packaging follows pragmatic conventions for the website:

- Consolidated export: a single module exports the canonical tools array and utility functions.
- Structured exports: category arrays, filtered subsets, and analytics summaries available via exported getters.
- Versioning and metadata: schema version, taxonomy version, last_updated timestamp, source snapshot notes.
- Build-time enforcement: category quotas and validation gates ensure coverage and quality before release.

Example JSON structures illustrate canonical and source-specific variants.

Example: normalized tool entry (subset)

```json
{
  "name": "Example AI Tool",
  "description": "A sample tool demonstrating normalization across sources.",
  "category": "Productivity",
  "pricing": "freemium",
  "website_url": "https://example-ai-tool.example",
  "source": "Toolify",
  "source_url": "https://www.toolify.ai/example-tool",
  "tags": ["productivity", "automation"],
  "provenance": "Toolify category page; captured 2025-10-30",
  "last_seen_at": "2025-10-30T00:00:00Z"
}
```

Example: Product Hunt launch item (subset)

```json
{
  "name": "Example AI Launch",
  "tagline": "Launch example",
  "description": "Description captured from Product Hunt.",
  "category": "Artificial Intelligence",
  "pricing_links": ["https://example.com/pricing"],
  "votes": 312,
  "source": "Product Hunt",
  "source_url": "https://www.producthunt.com/products/example-ai-launch",
  "provenance": "GraphQL API query; captured 2025-10-30",
  "last_seen_at": "2025-10-30T00:00:00Z"
}
```

Example: GitHub repository entry (subset)

```json
{
  "name": "example-ai-repo",
  "description": "Example repository for AI tooling.",
  "topics": ["ai", "ai-tools"],
  "stars": 1523,
  "license": "MIT",
  "source": "GitHub",
  "source_url": "https://github.com/example/example-ai-repo",
  "provenance": "Topic 'ai-tools'; scraped 2025-10-30",
  "last_seen_at": "2025-10-30T00:00:00Z"
}
```

## Appendices

### Appendix A: Source catalog with fields and access notes

Table 13. Source catalog with fields and access methods

| Source Name | Reference | Data Type | Access Method | Example Fields |
|---|---|---|---|---|
| Toolify | Ref [^1], [^6], [^8], [^9] | Directory | Web UI; scraping | Name, description, category, pricing/plan, website link |
| Futurepedia | Ref [^4], [^5], [^10] | Directory | Web UI | Name, description, category, pricing, website link |
| TAAFT | Ref [^2], [^7] | Directory | Web UI; Kaggle dataset | Name, description, tags, website link |
| AI Tools Directory | Ref [^52] | Aggregator | Web UI | Name, description, category, link |
| Product Hunt (AI software) | Ref [^11], [^12], [^13] | Launch platform | API; web UI | Name, tagline, description, category, media, pricing links, votes |
| Product Hunt (AI databases) | Ref [^16] | Launch platform | API; web UI | Name, description, category, votes, pricing links |
| Product Hunt integrations | Ref [^50], [^51] | Integrations | Pipedream/n8n | Connectors for workflows |
| GitHub topics/lists | Ref [^17], [^18], [^19], [^20], [^21], [^22], [^23], [^25], [^46], [^47], [^48], [^49] | OSS repos | Web UI; scraping | Repo name, description, stars, topics, license, URL |
| GitHub trending limitation | Ref [^24] | Platform API note | N/A | Confirmation: no official trending API |
| Y Combinator directory | Ref [^36], [^37], [^39] | Startup DB | Web; dataset | Company name, batch, industry tags, website |
| Crunchbase AI startups hub | Ref [^38] | Startup DB | Web; API (commercial) | Company profile, funding, tags, website |
| Exploding Topics survey | Ref [^42] | Survey article | Web | Comparative guidance on startup databases |
| Kaggle AI tools dataset | Ref [^33] | Dataset | Download | Tool entries from TAAFT |
| Mendeley Data | Ref [^40] | Survey dataset | Download | Generative AI tools survey responses |
| Data.gov AI catalog | Ref [^45] | Dataset catalog | Web | AI-tagged datasets |
| OSS Insight | Ref [^48] | Analytics explorer | Web | Natural-language to SQL; repo metrics |
| State of AI; Stanford AI Index | Ref [^44], [^43] | Reports | Web; PDF | Adoption trends; market context |

### Appendix B: Field dictionary with allowed values and examples

Table 14. Field dictionary

| Field Name | Description | Data Type | Allowed Values | Example |
|---|---|---|---|---|
| name | Tool name | String | N/A | “Example AI Tool” |
| description | Normalized description | Text | N/A | “Demonstrates schema normalization.” |
| category | Primary category | Enum | One of 20 categories | “Productivity” |
| subcategory | Subcategory | Controlled vocab | Per category | “Agentic workflows” |
| pricing | Pricing tier | Enum | free, freemium, paid, trial | “freemium” |
| website_url | Canonical URL | String | https | “https://example.com” |
| source | Origin source | String | N/A | “Toolify” |
| source_url | Provenance link | String | https | “https://…” |
| tags | Source tags | Array[String] | Controlled | [“productivity”] |
| provenance | Capture details | String | N/A | “Category page; captured 2025‑10‑30” |
| last_seen_at | Timestamp | ISO 8601 | N/A | “2025‑10‑30T00:00:00Z” |

### Appendix C: Taxonomy change log template

Table 15. Taxonomy change log template

| Field | Description | Example |
|---|---|---|
| Version | Taxonomy version | v1.3.0 |
| Date | Release date | 2025‑09‑30 |
| Changes | List of changes | Merged “Image Analytics” into Computer Vision |
| Rationale | Reason for changes | Align with mutual exclusivity |
| Impact | Affected tools/workflows | 47 tools re-tagged |
| Owner | Responsible steward | Taxonomy Owner |

## References

[^1]: Best AI Tools Directory & AI Tools List – Toolify. https://www.toolify.ai/
[^2]: There’s An AI For That — Find The Right AI Tool For Any Task. https://theresanaiforthat.com/
[^3]: Futurepedia AI Directory: A Study (ResearchGate). https://www.researchgate.net/publication/392750769_Futurepedia_AI_Directory_A_Study
[^4]: Find The Best AI Tools & Software, Futurepedia.io. https://www.futurepedia.io/
[^5]: AI Tools – Futurepedia (category index). https://www.futurepedia.io/ai-tools
[^6]: All Categories – Toolify AI. https://www.toolify.ai/category
[^7]: Thea ranked #1 out of 27,728 AI Tools by TAAFT. https://www.theastudy.com/post/thea-ranked-1-out-of-27-728-by-there-s-an-ai-for-that
[^8]: Best AI Tools by Category – Toolify. https://www.toolify.ai/Best-AI-Tools-Category
[^9]: Top Trending AI Tools – Toolify. https://www.toolify.ai/Best-trending-AI-Tools
[^10]: Research Assistant AI Tools – Futurepedia. https://www.futurepedia.io/ai-tools/research-assistant
[^11]: The best AI software to try in 2025 – Product Hunt. https://www.producthunt.com/categories/ai-software
[^12]: Product Hunt API Documentation (v2 GraphQL). https://api.producthunt.com/v2/docs
[^13]: Artificial Intelligence – Product Hunt (topic). https://www.producthunt.com/topics/artificial-intelligence
[^14]: Producthunt Scraper API – Apify. https://apify.com/runtime/producthunt-scraper/api
[^15]: Product Hunt Scraper – ScraperAPI. https://www.scraperapi.com/solutions/producthunt-scraper/
[^16]: Best AI Databases – Product Hunt. https://www.producthunt.com/categories/ai-databases
[^17]: GitHub Trending. https://github.com/trending
[^18]: GitHub Topic: ai. https://github.com/topics/ai
[^19]: GitHub Topic: artificial‑intelligence‑projects. https://github.com/topics/artificial-intelligence-projects
[^20]: GitHub Topic: ai‑tools. https://github.com/topics/ai-tools
[^21]: GitHub Topic: ai‑project. https://github.com/topics/ai-project
[^22]: GitHub Topic: awesome‑ai‑tools. https://github.com/topics/awesome-ai-tools
[^23]: GitHub Topic: awesome‑ai. https://github.com/topics/awesome-ai
[^24]: How to get list of trending GitHub repositories by API? (Stack Overflow). https://stackoverflow.com/questions/30525330/how-to-get-list-of-trending-github-repositories-by-github-api
[^25]: mahseema/awesome‑ai‑tools. https://github.com/mahseema/awesome-ai-tools
[^26]: best‑of‑ai/ai‑directories. https://github.com/best-of-ai/ai-directories
[^33]: Kaggle: AI Tools Data (from TAAFT). https://www.kaggle.com/datasets/miguelcorraljr/y-combinator-directory
[^34]: Mendeley Data: Generative AI tools (survey dataset). https://data.mendeley.com/datasets/hft2w94pp2/1
[^35]: Crunchbase: List of top Database Startups. https://www.crunchbase.com/hub/database-startups
[^36]: Y Combinator: AI Startups. https://www.ycombinator.com/companies/industry/ai
[^37]: Y Combinator Directory. https://www.ycombinator.com/companies
[^38]: Crunchbase: Artificial Intelligence (AI) Startups. https://www.crunchbase.com/hub/artificial-intelligence-startups
[^39]: The Y Combinator Database (YCDB). https://www.ycdb.co/
[^40]: Mendeley Data: Generative AI tools (survey dataset) [survey]. https://data.mendeley.com/datasets/hft2w94pp2/1
[^41]: Y Combinator Directory – Kaggle dataset. https://www.kaggle.com/datasets/miguelcorraljr/y-combinator-directory
[^42]: Exploding Topics: 7 Top Startup Databases (2025). https://explodingtopics.com/blog/startup-databases
[^43]: Artificial Intelligence Index Report 2025 – Stanford HAI (PDF). https://hai.stanford.edu/assets/files/hai_ai_index_report_2025.pdf
[^44]: State of AI Report 2025. https://www.stateof.ai/
[^45]: Data.gov: Artificial Intelligence datasets. https://catalog.data.gov/dataset/?tags=artificial-intelligence
[^46]: nanogiants/awesome‑ai‑tools. https://github.com/nanogiants/awesome-ai-tools
[^47]: steven2358/awesome‑generative‑ai. https://github.com/steven2358/awesome-generative-ai
[^48]: GitHub Data Explorer – OSS Insight. https://ossinsight.io/explore/
[^49]: re50urces/Awesome‑AI. https://github.com/re50urces/Awesome-AI
[^50]: Product Hunt API Integrations – Pipedream. https://pipedream.com/apps/product-hunt
[^51]: Pivotal Tracker and Product Hunt: Automate Workflows – n8n. https://n8n.io/integrations/pivotal-tracker/and/product-hunt/
[^52]: AI Tools Directory. https://aitoolsdirectory.com/

## Information Gaps

- A fully enumerated list of 1000+ tools is not present in the context and must be compiled during population.
- Explicit tool counts for GitHub trending AI repositories are dynamic and require date-stamped snapshots.
- Futurepedia total tool counts vary across time and sources; snapshotting is required.
- No official API for Toolify/TAAFT is identified; scraping may be required with compliance review.
- Category taxonomies differ across sources; crosswalk mappings need iterative refinement.

This blueprint outlines the ingestion, normalization, deduplication, and governance plan to produce a high-quality, trustworthy dataset for the Creed Automations website. It is intentionally pragmatic: it leverages reliable sources, normalizes heterogeneous data, embeds provenance, and establishes operational controls to maintain the dataset over time.
// Cloud platforms, from the hyperscalers to GPU clouds and app hosts. Checked against news up to late 2026.
// Format: "slug|Name|Owner or old name (optional)|Type|Brief|Best for|Note (optional)"
const raw = `
aws|Amazon Web Services|AWS · Amazon|Hyperscaler|The largest cloud, with 200+ services from servers to AI, in regions worldwide.|Almost any workload, at any scale|
azure|Microsoft Azure|Microsoft|Hyperscaler|Microsoft's cloud, closely tied to Windows, Active Directory, Office and OpenAI models.|Companies already on Microsoft tools|
gcp|Google Cloud|GCP · Google|Hyperscaler|Google's cloud, strong in data, analytics, Kubernetes and AI.|Data, machine learning and Kubernetes|
oci|Oracle Cloud Infrastructure|OCI · Oracle|Hyperscaler|Oracle's cloud, fast-growing for AI training and Oracle Database workloads.|Oracle databases and large GPU clusters|
ibm|IBM Cloud|IBM|Hyperscaler|IBM's cloud, focused on hybrid setups and regulated industries like banking.|Banks and hybrid cloud with Red Hat OpenShift|
alibaba|Alibaba Cloud|Aliyun · Alibaba Group|Regional Giant|The largest cloud in China and across much of Asia.|Apps serving users in China and Asia|
tencent|Tencent Cloud|Tencent|Regional Giant|Tencent's cloud, strong in gaming, video and social apps.|Games, live video and apps in Asia|
huawei|Huawei Cloud|Huawei|Regional Giant|Huawei's cloud, widely used in China, the Middle East, Africa and Latin America.|Telecom and government projects in emerging markets|
baidu|Baidu AI Cloud|Baidu|Regional Giant|Baidu's cloud, built around its AI models and chips.|AI services in China|
yandex|Yandex Cloud|Yandex|Regional Giant|The leading local cloud in Russia and nearby countries.|Apps serving users in Russia and Central Asia|
naver|Naver Cloud|Naver|Regional Giant|South Korea's largest local cloud.|Korean companies and public sector|
sap|SAP Business Technology Platform|SAP BTP · SAP|Enterprise Platform|SAP's cloud platform for extending and connecting SAP systems.|Companies running SAP ERP|
salesforce|Salesforce Platform|Salesforce|Enterprise Platform|Builds apps and automations on top of Salesforce CRM data.|Custom CRM apps and workflows|
digitalocean|DigitalOcean|DO|Developer Cloud|Simple, low-cost servers, managed databases and Kubernetes with clear pricing.|Startups, side projects and small teams|
akamai|Akamai Cloud|Formerly Linode · Akamai|Developer Cloud|Linode's developer cloud, now run by Akamai alongside its large CDN.|Affordable servers close to users worldwide|
vultr|Vultr||Developer Cloud|Low-cost servers, bare metal and GPUs in many cities.|Cheap servers and GPUs in many locations|
contabo|Contabo||Developer Cloud|Very cheap virtual and dedicated servers from Germany.|Budget servers and self-hosting|
ovhcloud|OVHcloud||European & Sovereign|Europe's largest cloud provider, with its own data centres and servers.|Bare metal and EU data residency|
hetzner|Hetzner||European & Sovereign|German host known for very low prices on cloud and dedicated servers.|Best price-per-performance servers|
scaleway|Scaleway|Iliad Group|European & Sovereign|French cloud with servers, Kubernetes, serverless and GPUs.|EU-hosted apps and AI workloads|
ionos|IONOS Cloud|IONOS|European & Sovereign|German cloud from one of Europe's largest hosting companies.|EU businesses needing GDPR-friendly hosting|
stackit|STACKIT|Schwarz Group|European & Sovereign|German sovereign cloud from the owner of Lidl and Kaufland.|German and EU public sector and enterprises|
otc|Open Telekom Cloud|Deutsche Telekom|European & Sovereign|Deutsche Telekom's public cloud, run from German data centres.|Regulated companies in Germany|
exoscale|Exoscale|A1 Digital|European & Sovereign|Swiss-founded cloud with simple servers and Kubernetes across Europe.|Simple EU-hosted infrastructure|
upcloud|UpCloud||European & Sovereign|Finnish cloud known for fast storage and servers.|Fast, simple servers in Europe|
heroku|Heroku|Salesforce|App Platform (PaaS)|The original "git push to deploy" platform for web apps.|Existing Heroku apps|In sustaining-engineering mode since February 2026: few new features and no new enterprise contracts.
render|Render||App Platform (PaaS)|Deploys web services, workers, cron jobs and databases from Git.|Full-stack apps without managing servers|
railway|Railway||App Platform (PaaS)|Deploys apps and databases from Git with usage-based pricing.|Quick deploys of apps and side projects|
flyio|Fly.io||App Platform (PaaS)|Runs apps in lightweight VMs in regions close to users.|Low-latency apps spread around the world|
northflank|Northflank||App Platform (PaaS)|PaaS that can also run inside your own AWS, Azure or GCP account.|Teams wanting PaaS ease with cloud control|
koyeb|Koyeb||App Platform (PaaS)|Serverless platform for apps, APIs and GPU inference.|Serverless apps and AI inference|
sevalla|Sevalla|Kinsta|App Platform (PaaS)|App, database and static site hosting from the team behind Kinsta.|Simple app hosting with predictable pricing|
clevercloud|Clever Cloud||App Platform (PaaS)|French PaaS that runs apps on EU infrastructure.|EU-hosted apps without managing servers|
vercel|Vercel||Frontend & Edge|Frontend cloud for Next.js and other frameworks, with serverless functions.|Next.js and frontend-heavy apps|
netlify|Netlify||Frontend & Edge|Hosts static sites and web apps with serverless functions and forms.|Static sites, Jamstack and marketing sites|
cloudflare|Cloudflare|Workers, Pages, R2|Frontend & Edge|Runs code, storage and databases on its global edge network.|Fast global apps and cheap storage with no egress fees|
fastly|Fastly||Frontend & Edge|CDN and edge computing platform used by large media sites.|High-traffic sites needing a fast CDN|
deno-deploy|Deno Deploy|Deno|Frontend & Edge|Runs JavaScript and TypeScript at the edge with the Deno runtime.|Edge functions and small APIs|
github-pages|GitHub Pages|GitHub · Microsoft|Frontend & Edge|Free static site hosting straight from a GitHub repository.|Docs, portfolios and project pages|
firebase|Firebase|Google|Backend-as-a-Service|Google's backend with auth, NoSQL database, hosting and functions.|Mobile apps and quick MVPs|
supabase|Supabase||Backend-as-a-Service|Open-source backend on Postgres with auth, storage and realtime.|Apps that want Postgres with Firebase-style ease|
appwrite|Appwrite||Backend-as-a-Service|Open-source backend with auth, database, storage and functions.|Self-hostable or cloud backends|
amplify|AWS Amplify|Amazon|Backend-as-a-Service|Tools and hosting to build full-stack web and mobile apps on AWS.|Frontend teams building on AWS|
convex|Convex||Backend-as-a-Service|Reactive backend where database queries update the UI in real time.|Realtime apps written in TypeScript|
mongodb-atlas|MongoDB Atlas|MongoDB|Data & Database|Managed MongoDB on AWS, Azure or Google Cloud.|Document databases without running servers|
snowflake|Snowflake||Data & Database|Cloud data warehouse that separates storage from compute.|Analytics and data sharing|
databricks|Databricks||Data & Database|Data and AI platform built on Apache Spark and the lakehouse model.|Big data pipelines and machine learning|
neon|Neon|Databricks|Data & Database|Serverless Postgres that scales to zero and supports branching.|Postgres for serverless and preview apps|
planetscale|PlanetScale||Data & Database|Managed MySQL and Postgres built for scale.|High-traffic relational databases|
upstash|Upstash||Data & Database|Serverless Redis, Kafka-style queues and vector storage priced per request.|Caching and queues in serverless apps|
backblaze|Backblaze B2|Backblaze|Storage|Low-cost object storage that works with the S3 API.|Backups and cheap file storage|
wasabi|Wasabi||Storage|Object storage with flat pricing and no egress fees.|Large archives and backups|
coreweave|CoreWeave||GPU & AI Cloud|The largest "neocloud", built for AI training and inference on NVIDIA GPUs.|Large AI training clusters|
lambda|Lambda||GPU & AI Cloud|GPU cloud and servers made for deep learning teams.|On-demand GPUs for training|
nebius|Nebius||GPU & AI Cloud|AI-focused cloud with large NVIDIA GPU clusters in Europe and the US.|AI training and inference at scale|
crusoe|Crusoe||GPU & AI Cloud|AI cloud that builds data centres near cheap and clean energy.|Large GPU clusters|
together|Together AI||GPU & AI Cloud|GPU clusters plus APIs for running and fine-tuning open models.|Running and fine-tuning open-source models|
runpod|RunPod||GPU & AI Cloud|Rent GPUs by the hour or run serverless GPU endpoints.|Cheap GPUs for experiments and inference|
vastai|Vast.ai||GPU & AI Cloud|Marketplace that rents GPUs from many independent hosts.|Lowest-price GPUs for flexible jobs|
modal|Modal||GPU & AI Cloud|Runs Python functions on GPUs in the cloud with no servers to manage.|Serverless AI and batch jobs in Python|
fluidstack|Fluidstack||GPU & AI Cloud|Builds and runs large GPU clusters for AI labs.|Dedicated AI training clusters|
nscale|Nscale||GPU & AI Cloud|European AI cloud building large GPU data centres.|AI compute hosted in Europe|
`;

const platforms = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, aka, type, brief, bestFor, note] = line.split("|");
    return { slug, name, aka, type, brief, bestFor, note };
  });

export const types = ["All", ...new Set(platforms.map((p) => p.type))];

// Closed recently, so not listed above
export const closed = [{ name: "Equinix Metal", detail: "bare metal cloud, shut down on June 30, 2026" }];

export default platforms;

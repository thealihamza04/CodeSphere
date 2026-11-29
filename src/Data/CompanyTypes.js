// Kinds of companies, from MNCs to the local "Lala" company, and what working at each is like.
// Format: "slug|Name|Also called (optional)|Group|Brief|Examples|Good|Watch out"
const raw = `
startup|Startup||Size & Stage|A young company trying to find a product people will pay for, and grow fast.|Early Careem, early Airbnb, most Y Combinator companies|You learn fast, own big pieces of work and may get equity.|Long hours, shifting plans and the risk the company shuts down.
scale-up|Scale-up||Size & Stage|A startup that found what works and is now growing headcount and revenue quickly.|Stripe, Canva, Notion|Real growth, new roles opening and better pay than an early startup.|Processes change every few months and teams reorganise often.
unicorn|Unicorn|Decacorn (over $10B)|Size & Stage|A private startup valued at $1 billion or more.|SpaceX, ByteDance, Databricks|Strong brand on a CV, good pay and well-funded projects.|Valuations can fall, and layoffs often follow a tough funding year.
sme|SME|Small and medium enterprise|Size & Stage|A company with roughly 10 to 250 people, the backbone of most economies.|Local software houses, regional manufacturers, mid-size agencies|You see the whole business and get noticed quickly.|Smaller budgets, fewer perks and growth can be slow.
mnc|MNC|Multinational corporation|Size & Stage|A large company that operates in many countries from one global headquarters.|Google, Unilever, Nestlé, Procter & Gamble|Structured training, good benefits and a name that opens doors.|Slow decisions, layers of approval and a small slice of a huge system.
enterprise|Enterprise|Large corporation, Fortune 500|Size & Stage|A very large company with thousands of employees, often mostly in one country.|Walmart, Reliance Industries, Toyota|Stability, clear career ladders and big-scale problems.|Bureaucracy and legacy systems that are hard to change.
conglomerate|Conglomerate|Group of companies|Size & Stage|One parent that owns many businesses in unrelated industries.|Tata Group, Samsung, Engro, Berkshire Hathaway|Internal moves between very different businesses.|Each company may run its own way, so culture varies a lot.
sole-proprietor|Sole Proprietorship|Sole trader|Ownership & Legal|A business owned and run by one person, who is personally liable for its debts.|A freelance designer, a corner shop, a solo consultant|Simple to start and every decision is the owner's.|No separation between personal and business money.
partnership|Partnership|LLP|Ownership & Legal|Two or more owners who share profits, decisions and liability.|Law firms, accounting firms, small agencies|Shared skills and shared workload among founders.|Partners can disagree, and in a general partnership each is liable.
private-limited|Private Limited Company|Pvt Ltd, LLC, Ltd|Ownership & Legal|A company owned by a small group of shareholders, with shares not sold to the public.|Most software houses, many startups|Owners are protected from personal liability.|Raising money depends on finding private investors.
public-limited|Public Limited Company|PLC, listed company|Ownership & Legal|A company whose shares trade on a stock exchange, so anyone can own a piece.|Apple, Systems Limited, Unilever PLC|Transparency through public reports, and shares as part of pay.|Pressure to hit quarterly numbers.
family-business|Family Business|Family-owned company|Ownership & Legal|A company owned and run by one family, often across generations.|Walmart (Walton family), Ford, many local textile groups|Long-term thinking and loyalty to long-serving staff.|Top jobs often go to family members.
lala-company|Lala Company|Seth company, owner-run business|Common Labels|A local, owner-run business where the owner (the "Lala" or "Seth") makes every decision personally.|Traditional trading houses, small family software houses, local factories|Quick hiring, direct access to the owner and room to do many jobs.|Low pay, few written policies, late salaries and the owner's mood decides everything.
body-shop|Body Shop|Staff augmentation|Common Labels|A company that mainly rents its engineers out to clients and bills by the hour.|Many offshore IT vendors|Exposure to many clients and tech stacks.|You may not build anything of your own and can be moved without notice.
bootstrapped|Bootstrapped Company|Self-funded|Common Labels|A company that grows on its own revenue instead of investor money.|Basecamp, Mailchimp (before its sale), Zoho|Calmer pace, profitable focus and no pressure to grow at any cost.|Pay and hiring grow only as fast as revenue.
vc-funded|VC-funded Company|Venture-backed|Common Labels|A company that raised money from venture capital investors in exchange for shares.|Most startups and unicorns|Money to hire, build and grow quickly.|Investors expect fast growth, which can mean burnout or layoffs.
remote-first|Remote-first Company|Distributed company|Common Labels|A company built so most people work from home, often across time zones.|GitLab, Automattic, Zapier|No commute and the freedom to live anywhere.|Can feel isolating, and writing skills matter more than ever.
product-based|Product-based Company|Product company|Business Model|Builds and sells its own product to many customers.|Microsoft, Atlassian, Spotify|You own a product for years and see its impact.|Harder to get into, with interviews focused on fundamentals.
service-based|Service-based Company|IT services, software house|Business Model|Builds software for other companies as projects or ongoing contracts.|Infosys, TCS, Accenture, Systems Limited, 10Pearls|Easy to enter, with many projects and clients.|Work depends on what clients want, and deadlines are tight.
saas|SaaS Company|Software as a Service|Business Model|Sells software as a monthly or yearly subscription used in the browser.|Salesforce, Slack, Shopify|Steady recurring revenue and modern tech stacks.|Constant pressure to reduce churn and ship features.
agency|Agency|Digital agency, creative agency|Business Model|Does design, marketing or development work for many clients at once.|Ogilvy, Huge, local web agencies|Variety of brands and quick creative wins.|Client deadlines, frequent overtime and work that ends at handover.
consultancy|Consultancy|Consulting firm|Business Model|Sells expert advice and plans to other companies.|McKinsey, Deloitte, Boston Consulting Group|Fast learning across industries and strong exit options.|Heavy travel and long hours, especially early on.
bpo|BPO|Business process outsourcing, call centre|Business Model|Handles another company's support, data entry or back-office work.|Teleperformance, Concentrix, TRG|Many entry-level jobs and night shifts for foreign clients.|Repetitive work, strict targets and night shifts.
staffing|Staffing Agency|Recruitment agency, consultancy (in hiring)|Business Model|Finds and places workers in other companies, sometimes keeping them on its own payroll.|Randstad, Adecco, ManpowerGroup|Fast route to a job at a big client.|You are on the agency's payroll, not the client's, with fewer benefits.
gcc|Global Capability Centre|Captive centre, GCC, offshore development centre|Business Model|An MNC's own office in another country that does work for the parent company.|Google, JPMorgan and Walmart tech centres in India|Product work and MNC pay without moving abroad.|Big decisions are made at headquarters.
franchise|Franchise||Business Model|A business that pays to use another company's brand and system.|McDonald's, KFC, Subway outlets|A proven model and a known brand from day one.|Strict rules from the brand owner and fees on every sale.
holding|Holding Company|Parent company|Structure|A company that owns shares in other companies instead of making products itself.|Alphabet (owns Google), Berkshire Hathaway|Group-level roles across many businesses.|Little direct product work at the holding level.
subsidiary|Subsidiary|Daughter company|Structure|A company controlled by a parent that owns more than half of it.|YouTube (Alphabet), Instagram (Meta), Unilever Pakistan|The parent's resources with a smaller team's focus.|The parent can change strategy, merge or sell it.
joint-venture|Joint Venture|JV|Structure|A new company set up by two or more companies to work on one goal together.|Sony Ericsson, Hulu (at launch), Pak-Arab Refinery|Mix of skills and cultures from both parents.|Two bosses with different goals, and many JVs are short-lived.
government|Government Organisation|PSU, public sector company, state-owned enterprise|Sector|Owned and run by the state to provide public services.|PIA, WAPDA, Indian Railways, NHS|Job security, pension and fixed hours.|Slow promotion, politics and old tools.
semi-government|Semi-government Company|Autonomous body, statutory corporation|Sector|Owned or backed by the government but run like a company.|State Bank of Pakistan, NADRA, Emirates|Stability with somewhat better pay than pure government jobs.|Still bound by government rules and approvals.
ngo|NGO|Non-profit, charity|Sector|Works for a social cause and puts any surplus back into the mission.|Edhi Foundation, Red Cross, Akhuwat, Wikimedia|Meaningful work that helps people directly.|Lower pay and funding that depends on donors.
social-enterprise|Social Enterprise||Sector|A business that earns its own money but exists to solve a social problem.|Grameen Bank, TOMS, Kashf Foundation|Purpose and business skills together.|Balancing profit with mission is hard.
cooperative|Cooperative|Co-op|Sector|A business owned and run by its members, who share the profits.|Amul, credit unions, farmer co-ops|A voice in decisions and a share of profits.|Decisions take longer when every member gets a vote.
`;

const companies = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, aka, group, brief, examples, good, watch] = line.split("|");
    return { slug, name, aka, group, brief, examples, good, watch };
  });

export const groups = ["All", ...new Set(companies.map((c) => c.group))];

export default companies;

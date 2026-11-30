// Software used in construction preconstruction: design, estimating, scheduling, bidding and site work before ground is broken.
// Format: "slug|Category|Phase|Brief|Who uses it|Tools" (tools are comma-separated)
const raw = `
bim-authoring|BIM & Design Authoring|Design & BIM|Builds the 3D building model and drawings the whole team prices and plans from.|Architects, engineers, BIM managers|Autodesk Revit, Archicad, Tekla Structures, AutoCAD, Vectorworks, SketchUp, Bentley OpenBuildings Designer
civil-design|Civil & Site Design|Design & BIM|Designs grading, roads, drainage and utilities for the site.|Civil engineers, site designers|Autodesk Civil 3D, Bentley OpenRoads Designer, Carlson Civil Suite, 12d Model
structural-analysis|Structural Analysis|Design & BIM|Checks that the structure is safe and sizes beams, columns and foundations.|Structural engineers|ETABS, SAP2000, SAFE, STAAD.Pro, Autodesk Robot Structural Analysis, RISA-3D
energy|Energy & Sustainability Analysis|Design & BIM|Models energy use, daylight and the carbon footprint of design options.|Sustainability consultants, MEP engineers|IES VE, EnergyPlus, OpenStudio, eQUEST, One Click LCA, Autodesk Insight
feasibility|Feasibility & Generative Design|Design & BIM|Tests site layouts, unit mixes and massing options in minutes.|Developers, architects|TestFit, Autodesk Forma, Archistar
visualization|Rendering & Visualisation|Design & BIM|Turns the model into images, walkthroughs and VR for owner sign-off.|Architects, marketing teams|Enscape, Lumion, Twinmotion, V-Ray, D5 Render
clash-detection|Model Coordination & Clash Detection|Design & BIM|Finds where pipes, ducts and steel collide before they're built.|BIM coordinators, MEP trades|Autodesk Navisworks Manage, Autodesk BIM Collaborate Pro, Solibri, Revizto, Trimble Connect, BIMcollab, Dalux
takeoff|Quantity Takeoff|Estimating|Measures quantities, areas and lengths straight from drawings.|Estimators, quantity surveyors|Bluebeam Revu, PlanSwift, On-Screen Takeoff, Autodesk Takeoff, STACK, Togal.AI, Kreo
estimating|Cost Estimating|Estimating|Turns quantities into a priced estimate with labour, materials, equipment and markups.|Estimators, general contractors|Sage Estimating, Trimble WinEst, ProEst, DESTINI Estimator, CostX, Causeway Estimating, Cubit
model-estimating|5D / Model-based Estimating|Estimating|Links cost directly to BIM model elements, so the estimate updates when the design changes.|Estimators, quantity surveyors|CostX, RIB iTWO, Autodesk Navisworks Manage, DESTINI Estimator, Autodesk Takeoff
heavy-civil|Heavy Civil Estimating|Estimating|Estimates roads, bridges, earthwork and other infrastructure jobs.|Civil contractors|HCSS HeavyBid, B2W Estimate, InEight Estimate, Trimble WinEst
earthwork|Earthwork Takeoff|Estimating|Calculates cut and fill volumes from site surfaces.|Site contractors, civil estimators|AGTEK, Trimble Business Center, InSite SiteWork, Carlson Takeoff
mep-estimating|MEP Estimating|Estimating|Prices electrical, plumbing and HVAC work from fittings and labour units.|MEP subcontractors|Trimble Accubid, McCormick Systems, ConEst IntelliBid, Trimble QuoteSoft
cost-data|Cost Databases|Estimating|Published unit costs to price work and check estimates.|Estimators, cost consultants|RSMeans Data, BCIS, Spon's Price Books, Rawlinsons
scheduling|Scheduling|Planning|Builds the CPM schedule of activities, durations and dependencies.|Planners, project managers|Oracle Primavera P6, Microsoft Project, Asta Powerproject, Phoenix Project Manager, Smartsheet
pull-planning|Pull Planning & Lean|Planning|Plans work backwards from milestones with input from each trade.|Superintendents, lean coordinators|Touchplan, vPlanner, Outbuild
4d|4D Simulation|Planning|Links the schedule to the 3D model to show how the building goes up over time.|Planners, BIM managers|Bentley Synchro 4D, Autodesk Navisworks TimeLiner, Fuzor, Bexel Manager
risk|Schedule & Cost Risk Analysis|Planning|Runs simulations to find how likely the budget and finish date are.|Risk managers, planners|Oracle Primavera Risk Analysis, Safran Risk, Lumivero @RISK, Deltek Acumen
leads|Project Leads & Market Data|Bidding|Finds upcoming projects to bid on, with owners, budgets and dates.|Business developers, estimators|Dodge Construction Network, ConstructConnect, Glenigan, Barbour ABI, BCI Central
bid-management|Bid Management|Bidding|Sends bid invites to subcontractors, tracks responses and compares quotes.|Estimators, precon managers|Autodesk BuildingConnected, Procore Bid Management, ConstructConnect, PlanHub, SmartBid
prequalification|Subcontractor Prequalification|Bidding|Checks a subcontractor's safety record, finances and insurance before awarding work.|Risk managers, precon managers|Autodesk TradeTapp, Procore Prequalification, Highwire, ISNetworld, Avetta, Constructionline
crm|CRM & Business Development|Bidding|Tracks clients, pursuits and the pipeline of projects being chased.|Business developers, marketing teams|Unanet CRM (Cosential), Deltek Vantagepoint, Salesforce, HubSpot, Microsoft Dynamics 365
proposals|Proposals & Qualifications|Bidding|Produces bid documents, résumés and project sheets for a pursuit.|Marketing teams, proposal writers|OpenAsset, Adobe InDesign, Qorus, Loopio
precon-platform|Preconstruction Platforms|Collaboration|Joins estimating, bidding and budgets in one place, from early design to contract.|General contractors, precon teams|Procore Preconstruction, Autodesk Construction Cloud, Join, Buildertrend
documents|Document Management & Review|Collaboration|Stores drawings and specs, tracks versions and collects markups.|Whole project team|Autodesk Docs, Bluebeam Studio, Oracle Aconex, Procore Documents, Newforma, Egnyte
reality-capture|Reality Capture & Survey|Site|Captures existing site and building conditions as point clouds, scans and photos.|Surveyors, VDC teams|Autodesk ReCap, Leica Cyclone, Trimble RealWorks, Matterport, NavVis
drones|Drone Mapping|Site|Maps the site from the air for surveys, volumes and progress photos.|Surveyors, site teams|DroneDeploy, Pix4D, Propeller, Skycatch
gis|GIS & Site Analysis|Site|Shows zoning, terrain, flood zones and utilities around the site.|Developers, planners, civil engineers|Esri ArcGIS, QGIS, Google Earth Pro, Autodesk InfraWorks
`;

const split = (list) => list.split(",").map((t) => t.trim());

const categories = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, phase, brief, users, tools] = line.split("|");
    return { slug, name, phase, brief, users, tools: split(tools) };
  });

export const phases = ["All", ...new Set(categories.map((c) => c.phase))];

export default categories;

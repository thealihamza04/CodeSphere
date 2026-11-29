// Diagram types used to explain concepts, with what each is best for.
// Format: "slug|Name|Category|Brief|Best for"
const raw = `
flowchart|Flowchart|Process|Boxes and arrows showing the steps and decisions of a process.|Explaining a process or algorithm step by step
swimlane|Swimlane Diagram|Process|A flowchart split into lanes, one for each person or team.|Showing who does what in a shared process
cycle|Cycle Diagram|Process|Steps arranged in a loop that repeats.|Repeating processes, like a product life cycle
journey|User Journey Map|Process|The stages a user goes through, with how they feel at each.|Finding pain points in an experience
sequence|Sequence Diagram|Software|Messages passed between parts of a system over time.|API calls and request/response flows
class|Class Diagram|Software|Classes with their fields, methods and relationships.|Designing object-oriented code
state|State Diagram|Software|The states something can be in and what moves it between them.|UI states, workflows and state machines
use-case|Use Case Diagram|Software|Actors and the goals they can reach with a system.|Scoping features and requirements
architecture|Architecture Diagram|Software|The main parts of a system and how they connect.|Explaining how a system fits together
layers|Layered Diagram|Software|A system drawn as stacked layers, each building on the one below.|Tech stacks and layered architectures
network|Network Diagram|Software|Devices and the links between them.|Infrastructure and network topology
er|ER Diagram|Data|Entities, their fields and how they relate.|Designing database schemas
dfd|Data Flow Diagram|Data|How data moves between sources, processes and stores.|Tracing where data comes from and goes
mind-map|Mind Map|Thinking|Ideas branching out from one central topic.|Brainstorming and note-taking
spider|Spider Diagram|Thinking|Straight legs radiating from a central idea, with smaller legs for details.|Breaking one topic into its parts and sub-parts
concept-map|Concept Map|Thinking|Ideas joined by labelled links that say how they relate.|Showing how concepts connect
venn|Venn Diagram|Thinking|Overlapping circles showing what groups share.|Comparing overlap between sets
iceberg|Iceberg Diagram|Thinking|What is visible above the surface versus what is hidden below.|Root causes and hidden complexity
fishbone|Fishbone Diagram|Analysis|Causes branching off a spine toward one problem.|Root cause analysis
swot|SWOT Matrix|Analysis|Strengths, weaknesses, opportunities and threats in four boxes.|Strategic planning
matrix|2×2 Matrix|Analysis|Items placed in four quadrants by two criteria.|Prioritising, like impact vs effort
decision-tree|Decision Tree|Analysis|Branches that split on each choice until they reach an outcome.|Mapping choices and their outcomes
tree|Tree Diagram|Structure|Nodes branching from a single root.|Hierarchies and tree data structures
org-chart|Org Chart|Structure|People or roles arranged by who reports to whom.|Team and company structure
timeline|Timeline|Structure|Events placed in order along a line.|History, roadmaps and milestones
pyramid|Pyramid Diagram|Structure|Stacked levels, from a broad base to a narrow top.|Levels of importance, like Maslow's hierarchy
`;

const diagrams = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, category, brief, bestFor] = line.split("|");
    return { slug, name, category, brief, bestFor };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const categories = ["All", ...new Set(diagrams.map((d) => d.category).sort())];

export default diagrams;

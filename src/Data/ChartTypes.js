// Chart and graph types, with what each is best for.
// Format: "slug|Name|Category|Brief|Best for"
const raw = `
line|Line Chart|Trend|Points joined by a line to show how a value changes.|Trends over time
area|Area Chart|Trend|A line chart with the space below it filled.|Volume or totals over time
streamgraph|Streamgraph|Trend|Stacked areas that flow around a centre line instead of a baseline.|How the mix of many categories shifts over time
bar|Bar Chart|Comparison|Vertical bars whose heights compare values.|Comparing categories
lollipop|Lollipop Chart|Comparison|A thin line topped with a dot, a lighter bar chart.|Comparing many categories cleanly
dumbbell|Dumbbell Chart|Comparison|Two dots joined by a line for each category.|Before vs after, or gaps between two values
bullet|Bullet Chart|Comparison|A bar measured against a target marker and ranges.|Progress toward a goal
radar|Radar Chart|Comparison|Values plotted on spokes from a center point.|Comparing several attributes at once
pie|Pie Chart|Part-to-whole|A circle split into slices by share.|A few parts of one whole
doughnut|Doughnut Chart|Part-to-whole|A pie chart with a hole in the middle, often holding the total.|A few parts of one whole, with a headline number
radial-bar|Radial Bar Chart|Part-to-whole|Bars bent into rings around a center.|Progress of a few items
treemap|Treemap|Hierarchy|Nested rectangles sized by value.|Large hierarchies, like disk usage
sunburst|Sunburst Chart|Hierarchy|Rings of slices showing levels of a hierarchy.|Multi-level breakdowns
dendrogram|Dendrogram|Hierarchy|A tree whose branch heights show how similar items are.|Clustering results and family trees
circle-packing|Circular Packing|Hierarchy|Circles nested inside circles, sized by value.|Groups within groups at a glance
waffle|Waffle Chart|Part-to-whole|A grid of squares coloured by share.|Percentages that are easy to count
histogram|Histogram|Distribution|Bars that count how many values fall in each range.|Shape of a distribution
box-plot|Box Plot|Distribution|Shows median, quartiles and outliers.|Comparing spreads between groups
dot-plot|Dot Plot|Distribution|Each value drawn as a stacked dot.|Small datasets and frequency
scatter|Scatter Plot|Relationship|Points placed by two values.|Correlation between two measures
bubble|Bubble Chart|Relationship|A scatter plot where dot size is a third value.|Three measures at once
heatmap|Heatmap|Relationship|A grid where colour shows the value of each cell.|Patterns across two dimensions, like activity by day
funnel|Funnel Chart|Flow|Stages that narrow as items drop off.|Conversion through steps
sankey|Sankey Diagram|Flow|Flows whose width shows quantity between stages.|Where things come from and go
waterfall|Waterfall Chart|Flow|Floating bars showing increases and decreases to a total.|How a starting value becomes a final one
gantt|Gantt Chart|Flow|Horizontal bars on a timeline for tasks.|Project schedules
candlestick|Candlestick Chart|Financial|Boxes and wicks showing open, high, low and close.|Stock and crypto prices
gauge|Gauge Chart|KPI|A dial showing one value on a scale.|A single metric against limits
`;

const charts = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, category, brief, bestFor] = line.split("|");
    return { slug, name, category, brief, bestFor };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const categories = ["All", ...new Set(charts.map((c) => c.category).sort())];

export default charts;

// UI elements (components, not page blocks), based on the shadcn/ui component list.
// Format: "slug|Name|Category|Brief"
const raw = `
accordion|Accordion|Disclosure|Stacked headings that expand to reveal a section of content.
alert|Alert|Feedback|A callout that draws attention to an important message.
alert-dialog|Alert Dialog|Overlays|A modal that interrupts the user and asks them to confirm an action.
aspect-ratio|Aspect Ratio|Layout|Keeps content such as images or video at a fixed width-to-height ratio.
avatar|Avatar|Data Display|A small image or initials that represents a user.
badge|Badge|Data Display|A small label for status, counts or categories.
breadcrumb|Breadcrumb|Navigation|Shows where the current page sits in the site hierarchy.
button|Button|Actions|Triggers an action or event when clicked.
button-group|Button Group|Actions|A set of related buttons joined into one control.
calendar|Calendar|Forms|A month grid for picking or viewing dates.
card|Card|Layout|A container that groups related content and actions.
carousel|Carousel|Data Display|Slides through a set of items one view at a time.
chart|Chart|Data Display|Visualizes data as bars, lines, areas or pies.
checkbox|Checkbox|Forms|Toggles a single option on or off.
code-block|Code Block|Data Display|Displays formatted source code, often with a copy button.
collapsible|Collapsible|Disclosure|A single panel that can be shown or hidden.
combobox|Combobox|Forms|A text input combined with a filterable list of options.
command|Command|Navigation|A searchable menu of commands, often opened with a shortcut.
context-menu|Context Menu|Overlays|A menu that appears on right-click.
data-table|Data Table|Data Display|A table with sorting, filtering and pagination.
date-picker|Date Picker|Forms|An input that opens a calendar to choose a date.
dialog|Dialog|Overlays|A window over the page that requires the user's attention.
drawer|Drawer|Overlays|A panel that slides in from the bottom edge of the screen.
dropdown-menu|Dropdown Menu|Overlays|A menu of actions opened from a button.
empty|Empty|Feedback|A placeholder shown when there is no data yet.
field|Field|Forms|Pairs a form control with its label, description and error.
hover-card|Hover Card|Overlays|A preview card that appears when hovering a link.
input|Input|Forms|A single-line text field.
input-group|Input Group|Forms|An input with attached icons, text or buttons.
input-otp|Input OTP|Forms|Separate boxes for entering a one-time passcode.
item|Item|Data Display|A flexible row with media, title, description and actions.
kbd|Kbd|Data Display|Shows a keyboard key or shortcut.
label|Label|Forms|Accessible text that names a form control.
menubar|Menubar|Navigation|A horizontal bar of menus, like a desktop app's top menu.
native-select|Native Select|Forms|The browser's built-in select dropdown, styled.
navigation-menu|Navigation Menu|Navigation|Top-level site links with dropdown panels.
pagination|Pagination|Navigation|Moves between pages of results.
popover|Popover|Overlays|Floating content anchored to a trigger element.
progress|Progress|Feedback|Shows how far a task has advanced.
radio-group|Radio Group|Forms|Pick exactly one option from a set.
resizable|Resizable|Layout|Panels separated by draggable handles.
scroll-area|Scroll Area|Layout|A region with custom-styled scrollbars.
select|Select|Forms|Choose one value from a list in a dropdown.
separator|Separator|Layout|A thin line that divides content.
sheet|Sheet|Overlays|A side panel that slides in over the page.
sidebar|Sidebar|Navigation|A vertical panel for app navigation.
skeleton|Skeleton|Feedback|Grey placeholder shapes shown while content loads.
slider|Slider|Forms|Pick a value by dragging a thumb along a track.
spinner|Spinner|Feedback|Indicates that something is loading.
switch|Switch|Forms|An on/off toggle for a setting.
table|Table|Data Display|Rows and columns of data.
tabs|Tabs|Navigation|Switch between panels of content in the same space.
textarea|Textarea|Forms|A multi-line text field.
toast|Toast|Feedback|A brief message that appears in a corner and goes away.
toggle|Toggle|Actions|A button that switches between on and off.
toggle-group|Toggle Group|Actions|A set of toggles where one or more can be on.
tooltip|Tooltip|Overlays|A small label shown when hovering or focusing an element.
`;

const elements = raw
  .trim()
  .split("\n")
  .map((line) => {
    const [slug, name, category, brief] = line.split("|");
    return { slug, name, category, brief };
  })
  .sort((a, b) => a.name.localeCompare(b.name));

export const categories = ["All", ...new Set(elements.map((e) => e.category).sort())];

export default elements;

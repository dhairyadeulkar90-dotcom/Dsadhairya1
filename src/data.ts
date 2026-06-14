import { NoteItem, VideoItem, QuestionItem, Subject } from './types';

export const SUBJECTS: Subject[] = [
  { id: 'web-dev', name: 'Web Development', iconName: 'Globe', color: 'text-violet-400 bg-violet-400/10 border-violet-500/20' },
  { id: 'comp-sci', name: 'Computer Science', iconName: 'Cpu', color: 'text-indigo-400 bg-indigo-400/10 border-indigo-500/20' },
  { id: 'data-science', name: 'Data Science & Python', iconName: 'Database', color: 'text-fuchsia-400 bg-fuchsia-400/10 border-fuchsia-500/20' }
];

export const MOCK_NOTES: NoteItem[] = [
  {
    id: 'note-1',
    title: 'Modern React State Management with Hooks',
    subject: 'Web Development',
    category: 'React',
    difficulty: 'Intermediate',
    readTime: '6 min read',
    author: 'DDStudyHub Expert Team',
    summary: 'A deep dive into useState, useEffect, and custom hooks. Learn how to write elegant functional components and manage render cycles efficiently.',
    content: `## 🌍 The Paradigm Shift: React Hooks

React Hooks were introduced in React 16.8 to allow functional components to maintain state and perform side-effects without writing old-school ES6 class components. This guide provides a modern overview of essential state hooks.

---

### 1. useState: Local Component State

The \`useState\` hook lets you add React state to functional component states. It returns a stateful value and a function to update it.

\`\`\`typescript
import { useState } from 'react';

function Counter() {
  const [count, setCount] = useState<number>(0);

  return (
    <button onClick={() => setCount(count + 1)}>
      Clicked {count} times
    </button>
  );
}
\`\`\`

**⚠️ CRITICAL TIP:** Never mutate state values directly! Always invoke the updater function to schedule a re-render. If your state depends on the previous state, pass an updater function:
\`\`\`typescript
setCount(prevCount => prevCount + 1);
\`\`\`

---

### 2. useEffect: Managing Side Effects

The \`useEffect\` hook handles browser side effects (fetching data, manually changing the DOM, timer intervals, or custom subscriptions). It triggers after layout painting.

\`\`\`typescript
useEffect(() => {
  console.log("Component mounted or state updated");
  
  // Clean up function runs before unmounting or re-running effect
  return () => {
    console.log("Cleanup performed");
  };
}, [dependencyList]); // Primitive values or memoized handlers only!
\`\`\`

#### ⚠️ Dependency Array Best Practices:
* **Empty Array \`[]\`**: Runs exactly once during mounting. Excellent for API triggers or key listeners.
* **With Variables \`[userId]\`**: Re-runs whenever the \`userId\` value changes.
* **No Array**: Runs on **every** single render cycle. Avoid this to prevent infinite feedback loops!

---

### 3. Custom Hooks: Code Reusability

Whenever stateful logic needs to be shared across multiple modules, create a **Custom Hook**. It is a standard TypeScript function whose name must begin with the word "use".

\`\`\`typescript
import { useState, useEffect } from 'react';

export function useWindowWidth() {
  const [width, setWidth] = useState<number>(window.innerWidth);

  useEffect(() => {
    const handleResize = () => setWidth(window.innerWidth);
    window.addEventListener('resize', handleResize);
    
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return width;
}
\`\`\`

Custom hooks make code elegant, self-contained, and perfectly modular. Use them to split complex component views into cleaner, testable blocks!`
  },
  {
    id: 'note-2',
    title: 'Demystifying Big O Notation & Algorithmic Complexity',
    subject: 'Computer Science',
    category: 'Algorithms',
    difficulty: 'Beginner',
    readTime: '8 min read',
    author: 'Prof. Julia Roberts',
    summary: 'Master the scale-based metric to represent Time & Space complexity. Essential for software design decisions and dynamic programming interviews.',
    content: `## 🚀 Scaling Code: Understanding Big O

In computer science, **Big O Notation** is used to categorize algorithms according to how their run time or space requirements grow as the input size ($n$) scales towards infinity. 

Big O focuses on **worst-case efficiency**, giving us a guaranteed upper bound on execution parameters.

---

### 🧭 The Pillars of Complexity

| Notation | Name | Complexity Description & Scaling Pattern |
| :--- | :--- | :--- |
| **$O(1)$** | Constant | Runtime does not vary with input size. Example: indexing an array element directly. |
| **$O(\log n)$** | Logarithmic | Input size halving on every cycle. Example: Binary Search in sorted items. |
| **$O(n)$** | Linear | Linear traversal proportional to input length. Example: Linear searching in unsorted arrays. |
| **$O(n \log n)$** | Linearithmic | Divide-and-conquer strategy loops. Typical of optimal sorting: Merge Sort, Quick Sort. |
| **$O(n^2)$** | Quadratic | Nested loops over the input length. Typical of basic sorting: Bubble Sort, Selection Sort. |
| **$O(2^n)$**| Exponential | Calculations doubling with every single addition. Classic examples: naive Fibonacci recursion. |

---

### 🔍 Standard Case Analysis

#### Example 1: Constant Complexity $O(1)$
No matter how large our input database is, looking up an active state takes consistent static time:
\`\`\`typescript
function getFirstElement<T>(items: T[]): T | undefined {
  return items.length > 0 ? items[0] : undefined;
}
\`\`\`

#### Example 2: Linear Complexity $O(n)$
Traversing a single loop where runtime increases relative to input length:
\`\`\`typescript
function scanList(items: string[], query: string): boolean {
  for (const item of items) {
    if (item === query) return true;
  }
  return false;
}
\`\`\`

#### Example 3: Quadratic Complexity $O(n^2)$
Double indexing nested arrays. If $n = 100$, the core block executes $100 \\times 100 = 10,000$ times.
\`\`\`typescript
function printGridPairs(items: number[]) {
  for (let i = 0; i < items.length; i++) {
    for (let j = 0; j < items.length; j++) {
      console.log(items[i], items[j]);
    }
  }
}
\`\`\`

---

### 💡 Golden Rules for Big O Calculation

1. **Focus on the Worst-Case**: Assume execution variables encounter unfavorable conditions.
2. **Drop Constant Factors**: $O(2n)$ simplifies down to linear $O(n)$.
3. **Keep Dominant Terms Only**: An algorithm scaling with $O(n^2 + n)$ simply collapses to $O(n^2)$ because as $n$ scales towards millions, the quadratic growth overshadows the linear term.`
  },
  {
    id: 'note-3',
    title: 'A Definitive Guide to CSS Flexbox & Grid Layouts',
    subject: 'Web Development',
    category: 'CSS / Styling',
    difficulty: 'Beginner',
    readTime: '5 min read',
    author: 'Alex Carter, UI/UX Lead',
    summary: 'Align, justify, and distribute UI items with confidence. Master responsive grid columns and nested flex items using native Tailwind CSS utilities.',
    content: `## 🎨 Designing modern UI Layouts

To create visually spectacular and responsive application frames, contemporary developers rely on native browser layout engines: **CSS Flexbox** (1D direction distribution) and **CSS Grid** (2D row and column layout).

---

### 🔀 1. CSS Flexbox (One-Dimensional Layouts)

Flexbox arranges elements in a single dimension: a **row** or a **column**. It handles proportional alignment, justification, and dynamic sizing perfectly across varying viewport boundaries.

#### Essential Flexbox Properties (Tailwind counterparts):

* **Container Class**: \`display: flex\` (\`flex\`)
* **Direction**: \`flex-row\` (horizontally aligned) vs \`flex-col\` (stacked vertically)
* **Main-Axis Alignment**: \`justify-start\`, \`justify-center\`, \`justify-between\` (distributes space evenly)
* **Cross-Axis Alignment**: \`items-start\`, \`items-center\`, \`items-stretch\`
* **Wrapping Behavior**: \`flex-wrap\` (makes responsive wrap-around grids possible)

#### Flexbox Code Example:
\`\`\`html
<div class="flex flex-row justify-between items-center gap-4 bg-slate-900 p-4 rounded-xl">
  <div class="p-4 bg-violet-600 text-white rounded">Nav Item A</div>
  <div class="p-4 bg-violet-600 text-white rounded">Nav Item B</div>
  <div class="p-4 bg-violet-600 text-white rounded">Nav Item C</div>
</div>
\`\`\`

---

### 🏁 2. CSS Grid (Two-Dimensional Layouts)

CSS Grid is designed for complex, two-dimensional coordinate layouts (web layouts with rows, columns, rails, page sidebars, and masonry structures simultaneously).

#### Essential Grid Properties in Tailwind:
* **Container**: \`grid\`
* **Column definitions**: \`grid-cols-1 md:grid-cols-3\` (allows 1 column on mobile screens but 3 columns on standard tablets and desktops)
* **Gap offsets**: \`gap-4\` (leaves uniform spacing between cells safely)
* **Grid Spans**: \`col-span-2\` (allows a cell to stretch across multiple spaces)

#### Grid Code Example:
\`\`\`html
<div class="grid grid-cols-1 md:grid-cols-3 gap-6">
  <div class="col-span-1 md:col-span-2 bg-slate-900 p-6 rounded-lg border border-slate-800">
    <h3 class="text-xl font-bold">Primary Content (Double Span)</h3>
    <p class="text-slate-400 mt-2">Takes 2 columns space dynamically on wider desktop viewports.</p>
  </div>
  <div class="col-span-1 bg-slate-800 p-6 rounded-lg pointer-events-auto">
    <h3 class="text-xl font-semibold">Sidebar (Single Span)</h3>
    <p class="text-slate-400 mt-2">Perfect for side menus, filters, and auxiliary cards.</p>
  </div>
</div>
\`\`\`

---

### ⚖️ When to Choose Flexbox vs. Grid?

* **Choose Flexbox** when you need component-level alignment, content-driven sizing, or simple list-columns.
* **Choose Grid** when you need standard design grids, nested full-page layouts, overlapping elements, or strict grid structures.`
  },
  {
    id: 'note-4',
    title: 'Python for Data Analysis: Pandas Basics',
    subject: 'Data Science & Python',
    category: 'Pandas',
    difficulty: 'Advanced',
    readTime: '7 min read',
    author: 'Dr. Evelyn Foster',
    summary: 'Unlock the power of Pandas DataFrames, Series, filtering, grouping, and statistical aggregation. Perfect for raw data munging projects.',
    content: `## 🐼 Manipulating Data Streams with Python Pandas

**Pandas** is an open-source, highly popular data manipulation library built on top of NumPy. It introduces incredibly fast two-dimensional data containers named **DataFrames**, which feel very similar to rich Excel spreadsheets or SQL tables.

---

### 1. Initializing Pandas & Loading Files

First, ensure Python Pandas is installed, then import standard aliases.

\`\`\`python
import pandas as pd

# Load structural databases from local files or hosting endpoints
df = pd.read_csv('user_activity.csv')

# Look at the head rows right away
print(df.head(5))
\`\`\`

---

### 2. Core DataFrame Selection & Slicing

Slicing and filtering allows you to query relevant slices from vast multi-gigabyte files.

#### Filter by column:
\`\`\`python
# Get a single column (returns a Series)
user_names = df['username']

# Select multiple columns (returns a new DataFrame)
sub_df = df[['username', 'completed_hours', 'xp_points']]
\`\`\`

#### Filter by rows via conditions:
\`\`\`python
# Find users with high xp points who belong to a specific branch
expert_users = df[(df['xp_points'] > 500) & (df['subject'] == 'Web Development')]
\`\`\`

---

### 3. Aggregation & GroupBy Operations

GroupBy forms separate groups, applies formulas inside grouped items (like count, average, sum), and merges calculations into accessible lists.

\`\`\`python
# Calculate average user XP and max streak, grouped by their core subject
topic_analytics = df.groupby('subject').agg({
    'xp_points': 'mean',
    'streak': 'max',
    'id': 'count'
}).rename(columns={'id': 'total_students'})

print(topic_analytics)
\`\`\`

---

### ⚒️ Essential Pandas Cheat-sheet Methods

* \`df.info()\`: Get column names, variable data types, and non-null cell counts.
* \`df.describe()\`: Rapid calculation of statistical averages, counts, quartiles, and deviations.
* \`df.dropna()\`: Prune corrupted or empty data records safely to restore system integrity.
* \`df.fillna(0)\`: Substitute null variables with placeholder integers to safeguard calculation script loops.`
  }
];

export const MOCK_VIDEOS: VideoItem[] = [
  {
    id: 'vid-1',
    title: 'React Hooks Complete Crash Course',
    subject: 'Web Development',
    youtubeId: 'TNhaISOUy6Q',
    duration: '18:42',
    instructor: 'DDWebSchool Prof.',
    description: 'Learn custom React Hooks, useEffect cleanup rules, and basic optimization concepts in 18 minutes. Packed with live code examples.'
  },
  {
    id: 'vid-2',
    title: 'Tailwind CSS in 100 Seconds',
    subject: 'Web Development',
    youtubeId: 'mr15Xzb1Ook',
    duration: '2:15',
    instructor: 'Jeff Delany (Fireship)',
    description: 'A rapid overview of the utility-first CSS framework. Learn how inline styling is turned into lightning fast cached bundles.'
  },
  {
    id: 'vid-3',
    title: 'Data Structures & Algorithms for Beginners',
    subject: 'Computer Science',
    youtubeId: '8hly31xKli0',
    duration: '48:15',
    instructor: 'Programming with Mosh',
    description: 'A stellar conceptual guide explaining what Big O complexity represents in terms of hardware performance and dynamic lists.'
  },
  {
    id: 'vid-4',
    title: 'Python Pandas Tutorial in 10 Minutes',
    subject: 'Data Science & Python',
    youtubeId: 'WGO7Z6Nizsc',
    duration: '11:04',
    instructor: 'DataCamp Academy',
    description: 'Rapidly learn Pandas Series, DataFrames, filters, and standard aggregate equations on loaded CSV tables.'
  },
  {
    id: 'vid-5',
    title: 'Git & GitHub Tutorial for Beginners',
    subject: 'Computer Science',
    youtubeId: 'RGOj5yH7evk',
    duration: '35:20',
    instructor: 'Amigoscode',
    description: 'Master branch management, staged environments, remote configurations, repository conflicts, and pull request approvals.'
  }
];

export const MOCK_QUESTIONS: QuestionItem[] = [
  {
    id: 'q-1',
    question: 'In React, what are the cleanup conditions for a useEffect hook when the dependency array is specified as [userId]?',
    options: [
      'The cleanup function runs only when the component is unmounted from the DOM.',
      'The cleanup function runs every single time the component re-renders, regardless of the userId.',
      'The cleanup runs before the component is unmounted AND every time before the effect runs again due to a changed userId.',
      'React functional components do not provide cleanup functions within the useEffect hook.'
    ],
    correctOptionIndex: 2,
    explanation: 'The cleanup function in useEffect runs: 1. Immediately before unmounting to release resources. 2. Before running the current effect body again whenever dependencies (like userId) update. This prevents active subscription leakages.',
    subject: 'Web Development',
    difficulty: 'Medium'
  },
  {
    id: 'q-2',
    question: 'Which of the following describes the worst-case time complexity of searching inside a balanced Binary Search Tree (BST)?',
    options: [
      'O(1) - Constant execution parameters',
      'O(log n) - Logarithmic division scaling',
      'O(n) - Linear search scan loops',
      'O(n * log n) - Linearithmic dynamic trees'
    ],
    correctOptionIndex: 1,
    explanation: 'For balanced binary search trees, search branches discard half of the sub-items at each depth level, resulting in O(log n) worst-case scaling. If the search tree degrades into a standard line of elements, it scales at O(n).',
    subject: 'Computer Science',
    difficulty: 'Easy'
  },
  {
    id: 'q-3',
    question: 'How does the Tailwind CSS framework differ from traditional atomic stylesheet architectures like Bootstrap?',
    options: [
      'Tailwind relies on custom component tags instead of standard HTML markup tags.',
      'Tailwind exposes highly low-level Utility Classes (like flex, pt-4, text-slate-800) enabling developers to craft unique layouts without exiting the markup file.',
      'Tailwind compiles directly into binary assembly code for maximum page rendering speed in Chrome.',
      'Bootstrap is completely client-side, while Tailwind runs primarily in the NodeJS backend framework.'
    ],
    correctOptionIndex: 1,
    explanation: 'Tailwind is an expressive Utility-First CSS framework. Instead of importing pre-built cards or alerts, you author distinct layouts directly in HTML/React by chaining micro classes, completely eliminating heavy CSS override scripts.',
    subject: 'Web Development',
    difficulty: 'Medium'
  },
  {
    id: 'q-4',
    question: 'In Pandas, which DataFrame method displays statistical calculations like average mean, count limits, standard deviations, and quartiles directly?',
    options: [
      'df.info()',
      'df.head()',
      'df.describe()',
      'df.aggregate_all()'
    ],
    correctOptionIndex: 2,
    explanation: 'The df.describe() function computes statistical summaries for numeric series including count, mean, standard deviation, min, max, and percentiles.',
    subject: 'Data Science & Python',
    difficulty: 'Easy'
  },
  {
    id: 'q-5',
    question: 'What is the dominant term of the following time complexity expression: f(n) = 3n² + 40n log n + 500?',
    options: [
      'O(500)',
      'O(n log n)',
      'O(n²)',
      'O(n³)'
    ],
    correctOptionIndex: 2,
    explanation: 'Under Big O notation, we keep only the dominant growth term because it dominates the function as input lengths scale to infinity. Quadratic n² scales much faster than linearithmic n log n, so constant modifiers and lower terms are discarded, yielding O(n²).',
    subject: 'Computer Science',
    difficulty: 'Hard'
  },
  {
    id: 'q-6',
    question: 'Which CSS Grid configuration sets a responsive layout of 1 column on mobile and 3 columns on medium or larger desktop screens?',
    options: [
      'class="flex flex-col md:flex-row"',
      'class="grid grid-cols-1 md:grid-cols-3"',
      'class="grid cols-3 gap-responsive"',
      'class="inline-grid col-3-tablet"'
    ],
    correctOptionIndex: 1,
    explanation: 'Tailwind uses mobile-first media queries. class="grid grid-cols-1 md:grid-cols-3" loads 1 vertical column by default (mobile viewports), shifting to a triple span once reaching the screen size boundary matching the medium (md) breakpoint.',
    subject: 'Web Development',
    difficulty: 'Easy'
  }
];

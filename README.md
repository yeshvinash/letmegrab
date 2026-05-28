# letmegrab Dashboard

`letmegrab` is a modern finance dashboard built with React and Vite.  
It includes responsive layouts, interactive charts, reusable UI components, sortable transaction tables, and light/dark theme support.

## Tech Stack

- React 19
- Vite
- Tailwind CSS
- React Router
- ApexCharts (`react-apexcharts`)
- TanStack Table
- Radix UI (Popover)
- React Day Picker + Date FNS
- Lucide React

## Features

- Responsive dashboard layout (desktop, tablet, mobile)
- Collapsible sidebar + mobile drawer sidebar
- Header with responsive search, notifications, and profile dropdown
- Spending bar chart with hover interactions
- Donut chart for category spending
- Sortable transaction table with date range filter
- Reusable UI components (Card, Button, Popover, Calendar, Tooltip, etc.)
- Theme toggle powered by React Context (`ThemeContext`)

## Project Setup

### 1) Install dependencies

```bash
npm install
```

### 2) Run development server

```bash
npm run dev
```

### 3) Build for production

```bash
npm run build
```

### 4) Preview production build

```bash
npm run preview
```

## Folder Structure

```txt
src/
  components/
    Header/
    charts/
    dashboard/
    sidebar/
    ui/
  context/
  hooks/
  layout/
  pages/
  utils/
```

## Theme System

The app uses context-based theme state:

- `src/context/ThemeContextProvider.jsx` - manages theme state and toggling
- `src/context/ThemeContext.js` - context object
- `src/hooks/useTheme.js` - custom hook for consuming theme context

Theme mode is persisted in `localStorage`, and the `dark` class is applied to the root element for Tailwind dark variants.

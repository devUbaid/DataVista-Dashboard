# DataVista

## Description

DataVista is an interactive **data-visualization and analytics dashboard** that turns ~1,800 market-intelligence insight records into clear, explorable visuals. It helps users spot trends across sectors, regions, topics and countries — and drill into the underlying records — through rich charts, cross-filtering, and a full data browser. Every number on screen is queried live from the database, never read from a static file.

## Live Preview:


Live Link — https://data-vista-dashboard-nine.vercel.app/

## Pages

- **Dashboard:** The main analytics view — headline KPIs, a gradient hero, and the full chart grid (bubble, world map, radial, trend, doughnut, ranking bars) plus a top-10 Records Explorer preview.
- **Records:** A dedicated data browser with its own filter panel, a records-count badge, full pagination, and CSV export of the entire filtered set.
- **Reports & Geography:** Reserved sections in the navigation for upcoming dedicated report and map views.

## Features

### Visualizations:

- KPI cards with real SVG icons and a rotating gradient hero
- D3 beeswarm bubble chart — intensity vs likelihood (size = relevance, colour = sector)
- D3 world choropleth — records by country
- D3 radial bars — records by region
- Chart.js dual-axis line (year trend with a range picker), doughnut (PESTLE split), and ranking bars for sectors / topics / countries / sources

### Filtering & Exploration:

- Multi-value filters: End Year, Topics, Sector, Region, PEST, Source, SWOT, Country, City
- Metric range sliders: Intensity, Likelihood, Relevance
- Cross-filtering — click any chart, bar, or country on the map to add it as a filter
- Command palette search (⌘K) across insights, topics, sectors and countries
- Active-filter chips with individual remove + Clear all
- Filters persisted in the URL — shareable and reload-safe

### Data & Export:

- Paginated Records Explorer read live from the API
- CSV export of all currently-filtered records
- PNG export (download) of any individual chart

### Experience:

- Light / dark theme with theme-aware charts
- Fully responsive, mobile-friendly layout
- Collapsible left navigation rail
- Toast notifications for user actions

## Technologies Used

### Frontend:

- React: A JavaScript library for building user interfaces.
- Vite: A fast build tool and development server for modern web projects.
- Redux Toolkit + React-Redux: Predictable state management (domain + UI slices).
- React Router: Client-side routing with URL-persisted filters.
- Chart.js & D3.js: For the interactive charts, the world map, and custom visualizations.
- Axios: HTTP client with a shared instance, interceptors, and endpoint constants.

### Backend:

- Node.js: JavaScript runtime for building server-side applications.
- Express.js: Web framework used to build the REST API (layered routes → controllers → services).
- Mongoose: ODM for modeling and querying MongoDB.

### Database & Deployment:

- MongoDB Atlas: Cloud NoSQL database storing the insight records.
- Vercel: Hosting for the React frontend.
- Render: Hosting for the Node.js/Express API.

## Conclusion

DataVista is designed with a focus on clarity and interactivity, letting users move from a high-level overview to individual records without losing context. With cross-filtering, shareable filtered views, exports, and a clean light/dark interface, it demonstrates a full MERN data pipeline — from MongoDB through a layered Express API to a React dashboard powered by Chart.js and D3.js.

*Built by **Mohd Ubaid**. The dataset is synthetic / self-generated.*

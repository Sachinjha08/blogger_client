# Blog APP — Frontend (redesigned)

React 18 + Vite + Redux Toolkit. Logic, API calls and routes are unchanged — only the UI was rebuilt.

## Run
```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build -> dist/
```
Backend is expected at `http://localhost:7000/api/v1` (change in `src/API/EndPoints.js`).

## What's new
- Light / Dark theme (auto from system, toggle in navbar, remembered)
- Fully responsive: mobile drawer menu, fluid grids, admin table turns into cards on phones
- Animations: page transitions, scroll-reveal cards, animated gradient background,
  hover lifts, like pop, animated comments panel, skeleton loaders, modal transitions
  (all respect `prefers-reduced-motion`)
- Home: hero + live stats, search, empty states, image fallback
- Auth pages: split layout, icons, show/hide password, loading buttons
- Create Blog: live preview card
- My Blogs: edit modal + delete confirmation
- Admin: stat cards + delete confirmation
- 404 page

## Structure
```
src/
  App.jsx / App.css        routing + full design system (CSS variables)
  components/              Header, Footer, Modal, Reveal, BlogImage, AuthShell
  hooks/                   useTheme, useAuth
  pages/                   Home, Login, Register, MyBlog, CreateBlog, AdminDashboard, NotFound
```

# DevSphere Dashboard (HTML, CSS & JavaScript)

A responsive, static frontend recreation of the DevSphere developer workspace dashboard.

## Files
- `index.html` — dashboard structure and content
- `styles.css` — visual design, layout, and responsive styles
- `script.js` — local demo interactions

## Run locally
1. Extract the ZIP file.
2. Open the `devsphere_dashboard` folder.
3. Double-click `index.html`, or open the folder in VS Code and use the Live Server extension.

No build tools or package installation are required.

## Demo interactions
- Create project opens a form and adds a project card to the page.
- Accept / Decline updates collaboration request status.
- Connect changes the button state.
- Sidebar navigation highlights the selected item.
- Mobile menu opens and closes the sidebar.

## Important
This is a frontend-only local demonstration. It does not include authentication, a backend, database, real messaging, or server-side persistence. Data changes are held in the current page session only. The original DevSphere page includes additional routes; this package recreates the dashboard screen only.

Future backend integration can be implemented with Java Spring Boot REST APIs and MySQL.

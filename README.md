# Food Delivery Web Application

This is a web application project focused on a food delivery service, featuring various sections like a dynamic menu with tabs, a promotional timer, a calorie calculator, an image slider, and contact forms. It also includes an administration panel for managing menu items.

## Features

*   **Dynamic Menu:** Browse food items categorized by tabs.
*   **Promotional Timer:** Displays a countdown for special offers.
*   **Calorie Calculator:** Helps users estimate calorie intake.
*   **Image Slider:** Showcase appealing food photography.
*   **Contact Forms:** Users can submit requests and inquiries.
*   **Admin Panel:**
    *   Authentication for secure access.
    *   View, add, edit, and delete menu items.
    *   View submitted user requests.

## Technologies Used

*   **Frontend:** HTML, CSS, JavaScript (ES6+)
*   **Bundling:** Webpack (with Babel for ES6+ transpilation)
*   **Backend:** Node.js with Express.js
*   **Data Storage:** `db.json` (for mock API data)
*   **Session Management:** `express-session`
*   **Environment Variables:** `dotenv`

## Getting Started

Follow these instructions to set up and run the project locally.

### 1. Install Dependencies

Navigate to the project's root directory in your terminal and run:

```bash
npm install
```

### 2. Build Client-side JavaScript

This project uses Webpack to bundle its client-side JavaScript. You need to compile the JavaScript files:

```bash
npx webpack
```

*(Note: If you plan on making frequent changes to JavaScript files, you can run `npx webpack --watch` to automatically recompile on file changes.)*

### 3. Start the Server

Once the client-side code is bundled, you can start the Node.js server:

```bash
npm start
```

The server will typically start on `http://localhost:3001`. You should see a message like `Server is running on port: 3001 and using db.json`.

### 4. Access the Application

Open your web browser and navigate to:

*   **Main Application:** `http://localhost:3001/index.html` (or simply `http://localhost:3001`)
*   **Admin Panel Login:** `http://localhost:3001/login.html`

## Admin Panel Access

To log into the administration panel, you need to set up administrator credentials using environment variables.

1.  **Create a `.env` file:** In the root directory of your project, create a file named `.env`.
2.  **Add Credentials:** Add the following lines to your `.env` file, replacing `your_admin_username` and `your_admin_password` with your desired credentials, and `a_secret_key_for_sessions` with any unique string:

    ```
    ADMIN_USERNAME=your_admin_username
    ADMIN_PASSWORD=your_admin_password
    SESSION_SECRET=a_secret_key_for_sessions
    ```
3.  **Restart the Server:** After creating or modifying the `.env` file, you **must** restart your server (`npm start`) for the changes to take effect.
4.  **Login:** Navigate to `http://localhost:3001/login.html` and use your defined `ADMIN_USERNAME` and `ADMIN_PASSWORD` to log in.

## Live Demo Hosting

This is a full-stack application with a Node.js backend. It cannot be hosted directly on static site hosting services like GitHub Pages. To deploy a live demo, you will need a hosting provider that supports Node.js applications (e.g., Heroku, Render).
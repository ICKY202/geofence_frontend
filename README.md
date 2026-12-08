# Getting Started – Frontend

## 1. Prerequisites

Make sure the following are installed:

- Node.js (v22 or later)
- npm
- Git

Verify the installations:

```bash
node -v
npm -v
```

## 2. Clone the Repository

Clone the frontend repository and navigate into the project directory:

```bash
git clone <FRONTEND_REPOSITORY_URL>
cd <PROJECT_DIRECTORY>
```

## 3. Install Dependencies

Install the project dependencies:

```bash
npm install
```

If `package-lock.json` is available, you can use:

```bash
npm ci
```

## 4. Configure Environment Variables

Create a `.env.local` file in the project root.

Add the backend API URL:

```env
VITE_API_URL=http:https://geofence-backend-ljpv.onrender.com
```

Make sure the backend application is running and accessible at the configured URL.

## 5. Start the Application

Run the following command:

```bash
npm run dev
```

The frontend application will be available at:

```text
http://localhost:5173
```

Open the URL in your browser to access the application.

## 6. Available Commands

| Command | Description |
|---|---|
| `npm install` | Install project dependencies |
| `npm run dev` | Start the development server |
| `npm run build` | Generate production build |
| `npm run preview` | Preview the production build |

**Note:** Whenever environment variables are modified, restart the development server for the changes to take effect.

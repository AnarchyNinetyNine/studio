# MICIAC - Community Platform

This is a Next.js starter project for a community platform, built with Firebase and styled with Tailwind CSS and Shadcn/UI.

## Overview

This project provides a starting point for building a feature-rich community website. It includes pre-built pages for user authentication, a forum, and informational sections for conferences, training, and workshops. The design is modern, responsive, and easily customizable.

## Features

*   **Next.js App Router:** Utilizes the latest Next.js features for routing and layouts.
*   **User Authentication:** Includes pages for sign-in, sign-up, and forgot-password flows.
*   **Community Forum:** A dedicated section for users to engage in discussions.
*   **Informational Pages:** Pre-built pages for:
    *   Conferences
    *   Training
    *   Workshops
*   **Styling:**
    *   **Tailwind CSS:** A utility-first CSS framework for rapid UI development.
    *   **Shadcn/UI:** A collection of re-usable components.
*   **TypeScript:** For type safety and improved developer experience.
*   **Firebase Ready:** Configured for easy deployment to Firebase Hosting.

## Getting Started

### Prerequisites

*   Node.js (v18 or later)
*   npm or yarn

### Installation

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-username/your-repo-name.git
    cd your-repo-name
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

### Running the Development Server

To start the development server, run:

```bash
npm run dev
```

Open your browser and navigate to `http://localhost:3000` to see the application in action.

## Deployment

This project is optimized for deployment on **Firebase**.

To deploy your application, you can use the Firebase CLI or the integrated deployment tools in your IDE. The project includes an `apphosting.yaml` file, which configures the deployment for Google App Hosting.

## Customization

### Theming

The color scheme and fonts can be easily customized by editing the `tailwind.config.ts` and `src/app/globals.css` files. The primary design tokens are defined in the `docs/blueprint.md` file.

### Components

The UI components are located in the `src/components/ui` directory. These components are built using Shadcn/UI and can be extended or modified to fit your needs.

### Content

The content for the pages can be found in the `src/app` directory. You can edit the JSX files to change the text, images, and other content.


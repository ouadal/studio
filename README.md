# IoT Central

Welcome to **IoT Central**, a real-time IoT dashboard built with Next.js and Firebase. This application allows users to manage and monitor their IoT devices seamlessly.

## Core Features

- **User Authentication**: Secure user sign-up and login using Firebase Authentication.
- **Device Management**: Add and name your IoT devices (e.g., lamps, sensors).
- **Real-time Data Display**: View live data from your devices on an interactive dashboard.
- **Device Control**: Send commands to your devices, like turning a light on or off.
- **Data Simulation**: Simulates real-time data updates for sensor devices.
- **Cloud-Native**: Built on modern web technologies and powered by Firebase services like Firestore and Authentication.

## Tech Stack

- **Framework**: [Next.js](https://nextjs.org/)
- **Backend & DB**: [Firebase](https://firebase.google.com/) (Authentication, Firestore)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [shadcn/ui](https://ui.shadcn.com/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **Forms**: [React Hook Form](https://react-hook-form.com/) & [Zod](https://zod.dev/)

---

## Getting Started

Follow these instructions to get a local copy up and running.

### Prerequisites

- Node.js (v18 or newer)
- npm, yarn, or pnpm
- A Firebase project

### Setup

1.  **Clone the repository:**
    ```bash
    git clone https://github.com/your-repo/iot-central.git
    cd iot-central
    ```

2.  **Install dependencies:**
    ```bash
    npm install
    ```

3.  **Set up Firebase:**
    - Create a new project on the [Firebase Console](https://console.firebase.google.com/).
    - In your project, go to **Project settings** > **General**.
    - Under "Your apps", create a new Web app.
    - Copy the `firebaseConfig` object values.

4.  **Configure Environment Variables:**
    - Create a `.env.local` file in the root of the project by copying the example file:
      ```bash
      cp .env.local.example .env.local
      ```
    - Populate `.env.local` with your Firebase config values:
      ```
      NEXT_PUBLIC_FIREBASE_API_KEY=AIza...
      NEXT_PUBLIC_FIREBASE_AUTH_DOMAIN=your-project-id.firebaseapp.com
      NEXT_PUBLIC_FIREBASE_PROJECT_ID=your-project-id
      NEXT_PUBLIC_FIREBASE_STORAGE_BUCKET=your-project-id.appspot.com
      NEXT_PUBLIC_FIREBASE_MESSAGING_SENDER_ID=...
      NEXT_PUBLIC_FIREBASE_APP_ID=1:...:web:...
      ```

5.  **Enable Firebase Services:**
    - Go to the **Authentication** section in the Firebase Console and enable the **Email/Password** sign-in method.
    - Go to the **Firestore Database** section and create a database. Start in **test mode** for easy setup (you can configure security rules later).

### Running the Development Server

Once the setup is complete, you can run the application locally:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result. You can now sign up for an account and start adding devices to your dashboard.

---

## Deployment

This application is ready to be deployed on [Firebase Hosting](https://firebase.google.com/docs/hosting) or any other platform that supports Next.js applications like Vercel or Netlify.

### AI-Generated Instructions

*(This section will be populated by an AI with detailed instructions for running and deploying the app.)*

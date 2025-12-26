# Campus FixIt - Issue Reporting App

A full-stack React Native application for reporting and managing campus maintenance issues.

## Tech Stack
- **Frontend**: React Native (Expo)
- **Backend**: Node.js, Express, MongoDB
- **Database**: MongoDB (Local or Atlas)

## Prerequisites
- Node.js installed
- MongoDB installed and running locally on port 27017
- Expo Go app on your mobile device (or Android Emulator)

## Setup Instructions

### 1. Backend Setup
The backend handles authentication and data storage.

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
   *(If `npm` is not in your PATH, provide the full path to npm, e.g., `& "C:\Program Files\nodejs\npm.cmd" install`)*

3. Start the server:
   ```bash
   npm start
   ```
   The server will run on `http://localhost:5000`.

### 2. Frontend Setup
The frontend is the mobile application.

1. Navigate to the frontend directory:
   ```bash
   cd ../frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Update API URL:
   - Open `src/services/api.js`.
   - If using Android Emulator, keep `http://10.0.2.2:5000/api`.
   - If using a physical device, replace `10.0.2.2` with your machine's local IP address (e.g., `192.168.1.5`).

4. Start the app:
   ```bash
   npx expo start
   ```
5. Scan the QR code with Expo Go or press `a` for Android Emulator.

## Features
- **Student**: Register/Login, View own issues, Report new issue (with image picker).
- **Admin**: View all issues, Mark issues as "In Progress" or "Resolved".

## Troubleshooting
- **Network Error**: Ensure your phone and PC are on the same Wi-Fi. Check `api.js` IP address.
- **MongoDB Error**: Ensure MongoDB service is running.

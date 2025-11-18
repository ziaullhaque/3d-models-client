# 3D Model Hub 🛸

## Project Overview

3D Model Hub is a full-stack web application for uploading, managing, previewing, and exploring 3D models. It allows users to register/login, add 3D models with thumbnails, filter models by category, and download models. This project simulates a real-world platform similar to Sketchfab, TurboSquid, or CGTrader, helping students understand 3D asset management, file uploads, authentication, and responsive design.

The application is fully responsive, secure, and integrates MongoDB for data storage and Firebase for authentication. Users can manage their own models and view/download models added by others.

## Live Demo

🌐 [Live Site](https://3d-models-client.netlify.app/)

## Key Features

- User Authentication (Email & Google Sign-In)
- Upload and manage 3D models with metadata and thumbnails
- Browse all models with search and multi-category filtering
- Private routes for adding, updating, and deleting models
- Model download functionality with counter increment
- My Models and My Downloads pages for user-specific content
- Responsive design for mobile, tablet, and desktop
- Dark/Light theme toggle
- Interactive toast notifications for actions
- Custom 404 page: “This 3D model was abducted by aliens!”

## Technology Stack

- **Frontend:** React.js, React Router, DaisyUI / TailwindCSS
- **Backend:** Node.js, Express.js
- **Database:** MongoDB
- **Authentication:** Firebase Auth
- **3D Viewing:** @react-three/fiber (WebGL)
- **Notifications:** SweetAlert2
- **Charts & Analytics:** Recharts
- **Deployment:** Netlify / Firebase (Client), Vercel (Server)

## Dependencies

- react
- react-dom
- react-router-dom
- @react-three/fiber
- sweetalert2
- tailwindcss / daisyui
- firebase
- axios
- mongoose
- dotenv
- cors
- express

## Installation & Running Locally

### Client-side

1. Clone the repository:
   ```bash
   git clone https://github.com/ziaullhaque/3d-models-client.git
   ```

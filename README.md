# Campus ZTA (Zero Trust Architecture)
**The Gateway to the Enclave**  

   A premium, cloud-based Campus Companion application built around the principles of Zero Trust Network Architecture ("Never Trust, Always Verify").

   This system demonstrates a highly secure, conceptually air-gapped environment featuring role-based dashboards, encrypted file storage, and real-time threat monitoring.

---

## Features

* **Identity Verification Portal:** A simulated, multi-step ZTA handshake that verifies user identity, device integrity, and establishes a secure tunnel before granting access.
* **Role-Based Enclaves:** 
  * **Students:** Access academic schedules and drop assignments into the secure vault.
  * **Faculty:** Manage the Student Integrity Roster and retrieve secure drops.
  * **Admins:** Monitor access logs in a real-time, SOC-style Threat Monitor terminal.
* **Secure Storage Vault:** Encrypted file uploads using `multer` with ZTA middleware validation. Uploaded resources can only be retrieved by verified tunnel sessions.
* **Premium UI/UX:** A deep dark mode design featuring glassmorphism (frosted UI cards), pulsing neon accents, and fluid Framer Motion animations.

---
## Screenshots 

![ss1](./images/ss1.png)
![ss2](./images/ss2.png)
![ss3](./images/ss3.png)
![ss4](./images/ss4.png)
![ss5](./images/ss5.png)

## Prerequisites

1. **Node.js** (v18+ recommended)
2. **MongoDB** (A cloud connection string via MongoDB Atlas, or a local instance running on port 27017).

---

##  Installation & Setup

### 1. The Backend (Node.js & Express)
The backend manages the ZTA middleware, identity store, and file vault.

```bash
cd backend

# Install dependencies 
npm install

# (Optional) Create a .env file to link a cloud database
# echo MONGODB_URI=mongodb+srv://<user>:<password>@cluster.mgo.net/campus_zta > .env

# Start the server (runs on port 5000)
node server.js
```

### 2. The Frontend (React & Vite & Tailwind)
The frontend serves the conceptual ZTA application.

```bash
cd frontend

# Install dependencies
npm install

# Start the Vite development server
npm run dev
```

### 3. (Optional) The C++ ZTA Core Layer
If you wish to test the underlying Linux TUN/TAP network interface mock:
```bash
cd security-zta
make
sudo ./ztaserver
./ztaclient
```

---

## 🎮 How to Use & Test the Application

1. **Launch Both Servers:** Ensure `node server.js` and `npm run dev` are both running.
2. **Open the Portal:** Navigate to **`http://localhost:5173`** in your browser.
3. **Seed the Database:** If this is your first time running the app, click the small **"First time? Seed Mock MongoDB"** button under the Quick Login Profiles on the frontend. This will provision the test accounts and clear any old files.
4. **Initiate Handshake:** Click one of the quick login profiles:
   * **Admin (`jane@campus.edu`)**
   * **Faculty (`john@campus.edu`)**
   * **Student (`alice@campus.edu`)**
   ...and click **Initiate Handshake**. Watch the verification sequence!
5. **Explore the Dashboards:**
   * Notice the "ZTA Tunnel: Secured" pulsing indicator in the top right.
   * If logged in as an Admin, watch the Threat Monitor terminal at the bottom of your dashboard.
6. **Test Secure Storage:** 
   * Click the **"Secure Storage"** tab on the left sidebar. 
   * Upload a real file using the "Upload File to Vault" button.
   * See the file populate in the Vault Contents table and successfully download it. The downloads are protected and proxied via the `X-ZTA-Tunnel` header requirement on the backend.

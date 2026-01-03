# ☁️ Deploying to Google Cloud Free Tier

This guide will help you run your rental portal 24/7 on Google Cloud Platform's (GCP) **Always Free** tier.

## Prerequisites
- A Google Account.
- A credit/debit card (required by Google for identity verification, but **you will not be charged** if you stay within the free limits).

---

## Step 1: Create the Free VM Instance

1.  Go to the [Google Cloud Console](https://console.cloud.google.com/).
2.  Create a **New Project** (e.g., "rental-portal").
3.  Navigate to **Compute Engine** > **VM instances**.
4.  Click **Create Instance** and configure ONLY the following (leave others as default):
    *   **Name**: `rental-server`
    *   **Region**: Must be `us-central1`, `us-west1`, or `us-east1` (to be free-eligible).
    *   **Machine configuration**:
        *   Series: `E2`
        *   Machine type: `e2-micro` (2 vCPU, 1 GB memory).
    *   **Boot disk**:
        *   Click "Change".
        *   Operating System: **Ubuntu**.
        *   Version: **Ubuntu 22.04 LTS** (x86/64).
        *   Size: **30 GB** (Standard persistent disk). This is the max free size.
    *   **Firewall**:
        *   Check [x] **Allow HTTP traffic**.
        *   Check [x] **Allow HTTPS traffic**.

5.  Click **Create**.

---

## Step 2: Configure Firewall for Admin Portal

By default, only port 80 (User Portal) is open. We need port 8080 for the Admin Portal.

1.  Search for **"Firewall policies"** (VPC network) in the top search bar.
2.  Click **Create Firewall Rule**.
3.  **Name**: `allow-admin-portal`
4.  **Targets**: `All instances in the network`
5.  **Source IPv4 ranges**: `0.0.0.0/0`
6.  **Protocols and ports**:
    *   Select **Specified protocols and ports**.
    *   Check **TCP** and enter: `8080`
7.  Click **Create**.

---

## Step 3: Deploy Your Code

1.  Go back to **VM instances** page.
2.  Click the **SSH** button next to your `rental-server`. A terminal window will open.
3.  **Clone your code**:
    *   If your code is on GitHub (Recommended):
        ```bash
        git clone https://github.com/YOUR_USERNAME/YOUR_REPO_NAME.git app
        cd app
        ```
    *   *Alternatively, you can manually upload files, but git is much easier.*

4.  **Run the Setup Script**:
    The project includes a special script to configure the server (swap space, docker, etc) automatically.
    
    ```bash
    # Make the script executable
    chmod +x scripts/gcp_setup.sh
    
    # Run it (requires sudo password if asked, usually not on GCP)
    sudo ./scripts/gcp_setup.sh
    ```

5.  **Wait for completion**. The first run takes about 5-10 minutes to install Docker and build the app.

---

## Step 4: Access Your App

Once the script finishes, it will print your server's IP address.

*   **User Portal**: `http://YOUR_SERVER_IP`
*   **Admin Portal**: `http://YOUR_SERVER_IP:8080`

> [!NOTE]
> If the Admin Portal doesn't load, verify Step 2 (Firewall Rule) was done correctly.

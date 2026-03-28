# MongoDB Setup Guide

## Quick Setup with MongoDB Atlas (Recommended - 5 minutes)

1. **Visit MongoDB Atlas**: https://www.mongodb.com/cloud/atlas/register

2. **Create Account** and sign in

3. **Create a Cluster**:
   - Click "Create" → Choose "Free" tier
   - Select region closest to you
   - Create cluster

4. **Create Database User**:
   - Go to "Database Access" in left menu
   - Click "Add New Database User"
   - Username: `admin`
   - Password: Create a strong password (save it!)
   - Click "Add User"

5. **Allow Network Access**:
   - Go to "Network Access"
   - Click "Allow Access from Anywhere" or add your IP
   - Click "Add Entry"

6. **Get Connection String**:
   - Go to "Databases"
   - Click "Connect" on your cluster
   - Choose "Drivers" → "Node.js"
   - Copy the connection string

7. **Update `.env` file** in backend folder:
   ```
   MONGO_URI=mongodb+srv://admin:YOUR_PASSWORD@YOUR_CLUSTER.mongodb.net/grocery-store?retryWrites=true&w=majority
   ```
   Replace:
   - `YOUR_PASSWORD` with your database user password
   - `YOUR_CLUSTER` with your cluster name

8. **Restart Backend**:
   ```powershell
   cd backend
   npm start
   ```

## Done! ✓
Your backend should now connect to MongoDB and the frontend signup will work.

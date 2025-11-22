# Clerk Setup Guide

## Step 1: Get Your Clerk API Keys (5 minutes)

1. **Go to** https://clerk.com
2. **Sign up** for a free account (use your email)
3. **Create a new application:**
   - Click "Create Application"
   - Name: "NoveChatAI"
   - Select authentication methods:
     - ✅ Email
     - ✅ Google
     - ✅ GitHub (optional)
   - Click "Create Application"

4. **Copy your API keys:**
   - You'll see two keys:
     - `VITE_CLERK_PUBLISHABLE_KEY` (starts with `pk_test_...`)
     - `CLERK_SECRET_KEY` (starts with `sk_test_...`)
   - **Keep these safe!**

## Step 2: Add Keys to .env File

Open your `.env` file and add these lines:

```env
# Clerk Authentication
VITE_CLERK_PUBLISHABLE_KEY=pk_test_your_key_here
CLERK_SECRET_KEY=sk_test_your_key_here
```

**Replace** `your_key_here` with your actual keys from Clerk dashboard.

## Step 3: Restart the Server

```bash
# Kill the current server
taskkill /F /IM node.exe

# Start again
npm run dev
```

## Step 4: Test Login

1. Go to http://localhost:3000
2. You should see a "Sign In" button
3. Click it and create an account
4. Try logging in with:
   - Email/password
   - Google (if enabled)

## That's It!

Your app now has proper authentication! 🎉

Users can:
- ✅ Sign up with email/password
- ✅ Sign in with Google
- ✅ Secure sessions
- ✅ Password reset
- ✅ Email verification

---

## Troubleshooting

**Problem:** "Clerk publishable key not found"
**Solution:** Make sure you added the keys to `.env` and restarted the server

**Problem:** "Invalid API key"
**Solution:** Double-check you copied the full key from Clerk dashboard

**Problem:** Login button not showing
**Solution:** Clear browser cache and refresh

📌 Bookmark Manager App

This is a simple full-stack Bookmark Manager built using Next.js and Supabase.

Users can log in with Google and manage their personal bookmarks securely.

🚀 Features

Google Login (Authentication using Supabase)

Add new bookmarks

View bookmarks

Edit bookmarks

Delete bookmarks

User-specific data (Each user sees only their own bookmarks)

Row Level Security (RLS) enabled

Fully deployed project

🛠️ Technologies Used

Next.js (App Router)

Supabase (Authentication + Database)

PostgreSQL

Tailwind CSS

Vercel (Deployment)

🔐 Authentication

Users sign in using Google.

Supabase handles authentication.

Session is automatically detected.

Only logged-in users can access the dashboard.

🗄️ Database Structure

Table: bookmarks

Columns:

id (uuid)

title (text)

url (text)

user_id (uuid)

created_at (timestamp)

Row Level Security ensures:

Users can only access their own data.

No user can see another user's bookmarks.

"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [user, setUser] = useState<any>(null);
  const [title, setTitle] = useState("");
  const [url, setUrl] = useState("");
  const [bookmarks, setBookmarks] = useState<any[]>([]);

  // Get logged in user

  useEffect(() => {
    // Get current session first
    supabase.auth.getSession().then(({ data }) => {
      const sessionUser = data.session?.user ?? null;
      setUser(sessionUser);

      if (sessionUser) {
        fetchBookmarks();
      }
    });

    // Listen for login/logout
    const { data: listener } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        const sessionUser = session?.user ?? null;
        setUser(sessionUser);

        if (sessionUser) {
          fetchBookmarks();
        } else {
          setBookmarks([]);
        }
      },
    );

    return () => {
      listener.subscription.unsubscribe();
    };
  }, []);

  // Fetch bookmarks
  const fetchBookmarks = async () => {
    const { data } = await supabase
      .from("bookmarks")
      .select("*")
      .order("created_at", { ascending: false });

    if (data) setBookmarks(data);
  };

  // Add bookmark
  const addBookmark = async () => {
    if (!title || !url) return;

    await supabase.from("bookmarks").insert({
      title,
      url,
      user_id: user.id,
    });

    setTitle("");
    setUrl("");
    fetchBookmarks();
  };

  // Delete bookmark
  const deleteBookmark = async (id: string) => {
    await supabase.from("bookmarks").delete().eq("id", id);
    fetchBookmarks();
  };

  const login = async () => {
    await supabase.auth.signInWithOAuth({
      provider: "google",
      options: {
        redirectTo: "http://localhost:3000",
      },
    });
  };

  const logout = async () => {
    await supabase.auth.signOut();
  };

  return (
    <div className="p-10 max-w-xl mx-auto">
      {!user ? (
        <button
          onClick={login}
          className="bg-black text-white px-4 py-2 rounded"
        >
          Login with Google
        </button>
      ) : (
        <>
          <div className="flex justify-between items-center mb-6">
            <p>Welcome {user.email}</p>
            <button
              onClick={logout}
              className="bg-red-500 text-white px-4 py-2 rounded"
            >
              Logout
            </button>
          </div>

          {/* Add Bookmark Form */}
          <div className="flex gap-2 mb-6">
            <input
              type="text"
              placeholder="Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="border p-2 flex-1"
            />
            <input
              type="text"
              placeholder="URL"
              value={url}
              onChange={(e) => setUrl(e.target.value)}
              className="border p-2 flex-1"
            />
            <button
              onClick={addBookmark}
              className="bg-blue-500 text-white px-4"
            >
              Add
            </button>
          </div>

          {/* Bookmark List */}
          <div className="space-y-2">
            {bookmarks.map((item) => (
              <div
                key={item.id}
                className="border p-3 flex justify-between items-center"
              >
                <div>
                  <p className="font-bold">{item.title}</p>
                  <a
                    href={item.url}
                    target="_blank"
                    className="text-blue-600 text-sm"
                  >
                    {item.url}
                  </a>
                </div>
                <button
                  onClick={() => deleteBookmark(item.id)}
                  className="text-red-500"
                >
                  Delete
                </button>
              </div>
            ))}
          </div>
        </>
      )}
    </div>
  );
}

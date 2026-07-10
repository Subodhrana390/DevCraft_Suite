"use client";

import React, { useState } from "react";
import { BookOpen, Plus, Trash2, CheckCircle } from "lucide-react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { useAuthStore } from "../../../store/authStore";
import Input from "../../../components/ui/Input";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";
import { BlogPost } from "../../../types";

export default function AdminBlogPage() {
  const { user } = useAuthStore();
  const queryClient = useQueryClient();

  const [title, setTitle] = useState("");
  const [summary, setSummary] = useState("");
  const [content, setContent] = useState("");
  const [category, setCategory] = useState("Web Development");
  const [author, setAuthor] = useState("Vikram Dev");
  const [readTime, setReadTime] = useState("5 min read");
  
  const [successMsg, setSuccessMsg] = useState(false);

  // Fetch blog posts
  const { data: posts = [], isLoading } = useQuery<BlogPost[]>({
    queryKey: ["posts"],
    queryFn: async () => {
      const res = await fetch("/api/posts");
      if (!res.ok) throw new Error("Failed to fetch blog posts");
      return res.json();
    },
    enabled: !!user
  });

  // Mutation to add post
  const addPostMutation = useMutation({
    mutationFn: async (payload: Omit<BlogPost, "id">) => {
      const res = await fetch("/api/posts", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload)
      });
      if (!res.ok) throw new Error("Failed to create post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
      setSuccessMsg(true);
      setTitle("");
      setSummary("");
      setContent("");
      setReadTime("5 min read");
      setTimeout(() => setSuccessMsg(false), 2000);
    }
  });

  // Mutation to delete post
  const deletePostMutation = useMutation({
    mutationFn: async (id: string) => {
      const res = await fetch(`/api/posts?id=${id}`, {
        method: "DELETE"
      });
      if (!res.ok) throw new Error("Failed to delete post");
      return res.json();
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["posts"] });
    }
  });

  const handlePublish = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim() || !summary.trim() || !content.trim()) {
      alert("Please fill in the title, summary, and article content.");
      return;
    }

    const slug = title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)/g, "");

    addPostMutation.mutate({
      title,
      slug,
      summary,
      content,
      category,
      author,
      readTime,
      publishedAt: new Date().toISOString().split("T")[0],
      coverImage: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80"
    });
  };

  const isPending = addPostMutation.isPending || deletePostMutation.isPending;

  return (
    <div className="flex flex-col gap-8 font-sans">
      
      {/* Header */}
      <div>
        <h2 className="font-display text-[26px] font-bold text-primary-dev mb-1">
          Blog & Resource Management
        </h2>
        <p className="text-[14px] text-body-dev">
          Draft technical guides, framework summaries, and architectural reports.
        </p>
      </div>

      {isLoading && posts.length === 0 ? (
        <Loader className="py-20" />
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Blog Publisher Form (Col 6) */}
          <div className="lg:col-span-6 border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
            <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 inline-flex items-center gap-2">
              <Plus size={18} className="text-accent-dev" /> Draft New Article
            </h3>

            {successMsg && (
              <div className="bg-signal/15 border border-signal/30 text-signal text-[13px] p-3 rounded-[6px] text-center mb-6 flex items-center justify-center gap-2">
                <CheckCircle size={16} /> Article published and added to resource center index.
              </div>
            )}

            <form onSubmit={handlePublish} className="flex flex-col gap-4">
              <Input
                label="Article Title"
                value={title}
                disabled={isPending}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="e.g. Building Multi-Agent RAG Workflows"
              />

              <Input
                label="Article Summary"
                value={summary}
                disabled={isPending}
                onChange={(e) => setSummary(e.target.value)}
                placeholder="A brief 1-sentence descriptor for the grid listing."
              />

              <div className="grid grid-cols-2 gap-4">
                <Input
                  label="Author Name"
                  value={author}
                  disabled={isPending}
                  onChange={(e) => setAuthor(e.target.value)}
                />
                <Input
                  label="Read Time"
                  value={readTime}
                  disabled={isPending}
                  onChange={(e) => setReadTime(e.target.value)}
                />
              </div>

              <div className="flex flex-col gap-1.5">
                <label className="text-[12px] font-medium tracking-[0.15em] text-muted-dev uppercase">
                  Category Channel
                </label>
                <select
                  value={category}
                  disabled={isPending}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full px-3 py-2 bg-surface border border-border-dev rounded-[8px] text-primary-dev font-sans text-[16px] focus:outline-none focus:border-accent-dev transition-colors appearance-none"
                >
                  <option value="Web Development">Web Development</option>
                  <option value="Mobile Development">Mobile Development</option>
                  <option value="AI Agent Development">AI Agent Development</option>
                  <option value="RAG Solutions">RAG Solutions</option>
                </select>
              </div>

              <Input
                label="Article Content (Markdown formats supported)"
                multiline
                rows={8}
                value={content}
                disabled={isPending}
                onChange={(e) => setContent(e.target.value)}
                placeholder="Write deep architectural details here..."
              />

              <Button type="submit" variant="primary" className="py-2.5 mt-2" disabled={isPending || successMsg}>
                {addPostMutation.isPending ? "Publishing..." : "Publish Article"}
              </Button>
            </form>
          </div>

          {/* Existing Articles Grid list (Col 6) */}
          <div className="lg:col-span-6 border border-border-dev bg-surface rounded-[8px] p-6 shadow-sm">
            <h3 className="font-display text-[18px] font-bold text-primary-dev pb-3 border-b border-border-dev/60 mb-6 flex items-center gap-2">
              <BookOpen size={18} className="text-accent-dev" /> Indexed Articles
            </h3>

            <div className="flex flex-col gap-4">
              {posts.map((post) => (
                <div key={post.id} className="border border-border-dev/80 bg-ink/20 rounded-[6px] p-4 flex justify-between items-center gap-4 hover:border-border-dev transition-colors">
                  <div className="overflow-hidden">
                    <h4 className="font-display font-bold text-[14px] text-primary-dev truncate">
                      {post.title}
                    </h4>
                    <div className="flex gap-2 text-[11px] text-muted-dev font-mono mt-1 uppercase">
                      <span>By {post.author}</span>
                      <span>&middot;</span>
                      <span>{post.category}</span>
                    </div>
                  </div>

                  <button
                    onClick={() => deletePostMutation.mutate(post.id)}
                    className="p-2 border border-border-dev/60 hover:border-warning-dev text-muted-dev hover:text-warning-dev rounded-[4px] transition-colors shrink-0"
                    title="Delete article"
                    disabled={isPending}
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              ))}
            </div>
          </div>

        </div>
      )}

    </div>
  );
}

"use client";

import React, { useState, useEffect } from "react";
import { Send, Paperclip, MessageSquare, FileText } from "lucide-react";
import { useAuthStore } from "../../../store/authStore";
import { useProjectStore } from "../../../store/projectStore";
import { useMessageStore } from "../../../store/messageStore";
import Button from "../../../components/ui/Button";
import Loader from "../../../components/ui/Loader";

export default function ClientMessagesPage() {
  const { user } = useAuthStore();

  // Zustand stores
  const { projects, fetchProjects, isLoading: projectsLoading } = useProjectStore();
  const { messages, fetchMessages, sendMessage } = useMessageStore();

  const [activeConversationId, setActiveConversationId] = useState<string>("");
  const [inputContent, setInputContent] = useState("");
  const [selectedFile, setSelectedFile] = useState<{ name: string; url: string; size?: string } | null>(null);
  const [isSending, setIsSending] = useState(false);

  // Fetch projects on mount
  useEffect(() => {
    if (user?.id) {
      fetchProjects(user.id);
    }
  }, [user?.id, fetchProjects]);

  const clientProjects = projects.filter(
    (p) => p.clientId === user?.id || user?.role === "admin" || user?.role === "developer"
  );

  // Set default conversation once projects are loaded
  useEffect(() => {
    if (clientProjects.length > 0 && !activeConversationId) {
      setActiveConversationId(clientProjects[0].id);
    }
  }, [clientProjects, activeConversationId]);

  // Fetch messages with polling
  useEffect(() => {
    if (activeConversationId) {
      fetchMessages(activeConversationId);
      const interval = setInterval(() => {
        fetchMessages(activeConversationId);
      }, 5000);
      return () => clearInterval(interval);
    }
  }, [activeConversationId, fetchMessages]);

  const activeMessages = messages;
  const activeProjectTitle = clientProjects.find((p) => p.id === activeConversationId)?.title || "General Chat";

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputContent.trim() && !selectedFile) return;
    if (!activeConversationId) return;

    setIsSending(true);
    try {
      await sendMessage(
        activeConversationId,
        user?.id || "u-client",
        user?.name || "Anonymous",
        user?.role || "client",
        inputContent,
        selectedFile || undefined
      );
      setInputContent("");
      setSelectedFile(null);
    } catch (err) {
      console.error(err);
    } finally {
      setIsSending(false);
    }
  };

  const handleAttachMockFile = () => {
    setSelectedFile({
      name: "updated-schema-v3.png",
      url: "#",
      size: "820 KB"
    });
  };

  const isSidebarLoading = projectsLoading && clientProjects.length === 0;

  return (
    <div className="flex h-[calc(100vh-10rem)] border border-border-dev rounded-[8px] overflow-hidden bg-surface shadow-sm font-sans">
      
      {/* Conversations Column Sidebar (240px wide) */}
      <div className="w-60 border-r border-border-dev bg-surface/50 flex flex-col shrink-0">
        <div className="p-4 border-b border-border-dev/60">
          <h3 className="font-display font-bold text-[16px] text-primary-dev">
            Conversations
          </h3>
        </div>
        
        <div className="flex-1 overflow-y-auto p-2 flex flex-col gap-1 custom-scrollbar">
          {isSidebarLoading ? (
            <Loader size={16} className="p-3" />
          ) : clientProjects.length > 0 ? (
            clientProjects.map((p) => {
              const isActive = p.id === activeConversationId;
              return (
                <button
                  key={p.id}
                  onClick={() => setActiveConversationId(p.id)}
                  className={`w-full text-left px-3 py-2.5 rounded-[6px] text-[13px] font-semibold transition-all duration-120 flex items-center gap-2.5 ${
                    isActive
                      ? "bg-accent-dim/15 text-primary-dev border-l-2 border-accent-dev"
                      : "text-body-dev hover:bg-border-dev/20 hover:text-primary-dev"
                  }`}
                >
                  <MessageSquare size={14} className={isActive ? "text-accent-dev" : "text-muted-dev"} />
                  <span className="truncate">{p.title}</span>
                </button>
              );
            })
          ) : (
            <div className="text-[12px] text-muted-dev p-3">No active project chats.</div>
          )}
        </div>
      </div>

      {/* Messaging Log Workspace (Right side) */}
      <div className="flex-grow flex flex-col bg-ink/20">
        {/* Active conversation title header */}
        <div className="p-4 border-b border-border-dev/60 bg-surface/30">
          <h3 className="font-display font-bold text-[15px] text-primary-dev">
            {activeProjectTitle} &mdash; Dev Channel
          </h3>
        </div>

        {/* Message Log Thread (Flat flow style) */}
        <div className="flex-grow overflow-y-auto p-6 flex flex-col gap-6 custom-scrollbar">
          {activeMessages.length > 0 ? (
            activeMessages.map((msg) => {
              const formattedTime = new Date(msg.timestamp).toLocaleTimeString([], {
                hour: "2-digit",
                minute: "2-digit"
              });

              return (
                <div key={msg.id} className="flex flex-col gap-1.5 items-start max-w-2xl text-left border-l border-border-dev/30 pl-4 py-0.5">
                  <div className="flex items-center gap-2">
                    <span className="font-mono text-[11px] font-bold text-accent-dev uppercase tracking-wide">
                      {msg.senderName} ({msg.senderRole})
                    </span>
                    <span className="font-mono text-[10px] text-muted-dev">
                      [{formattedTime}]
                    </span>
                  </div>
                  <p className="font-sans text-[14.5px] leading-[22px] text-primary-dev/90 whitespace-pre-wrap">
                    {msg.content}
                  </p>

                  {msg.attachment && (
                    <div className="flex items-center gap-2.5 bg-surface border border-border-dev rounded-[6px] px-3 py-2 mt-1 select-none">
                      <FileText size={16} className="text-muted-dev" />
                      <div className="flex flex-col text-left">
                        <span className="text-[12px] font-bold text-primary-dev">{msg.attachment.name}</span>
                        {msg.attachment.size && <span className="text-[10px] text-muted-dev">{msg.attachment.size}</span>}
                      </div>
                      <a href={msg.attachment.url} className="text-accent-dev hover:text-accent-dev/80 ml-2">
                        <Paperclip size={14} />
                      </a>
                    </div>
                  )}
                </div>
              );
            })
          ) : (
            <div className="flex-1 flex items-center justify-center text-muted-dev text-[13px]">
              No messages posted yet. Start the thread scoping discussion.
            </div>
          )}
        </div>

        {/* Messaging Inputs Drawer */}
        <form onSubmit={handleSendMessage} className="p-4 border-t border-border-dev/60 bg-surface/30 flex flex-col gap-3">
          
          {selectedFile && (
            <div className="flex items-center justify-between bg-accent-dim/10 border border-accent-dev/20 p-2 rounded-[6px] text-[12px] text-primary-dev">
              <span className="truncate">Attached: {selectedFile.name} ({selectedFile.size})</span>
              <button type="button" onClick={() => setSelectedFile(null)} className="text-warning-dev font-bold">X</button>
            </div>
          )}

          <div className="flex gap-2">
            <button
              type="button"
              onClick={handleAttachMockFile}
              className="rounded-[8px] border border-border-dev p-3 text-body-dev hover:bg-surface hover:text-primary-dev transition-colors bg-surface/50 shrink-0"
              title="Attach mockup screenshot file"
              disabled={isSending}
            >
              <Paperclip size={16} />
            </button>
            <input
              type="text"
              placeholder="Message this channel (Linear-style markdown thread)..."
              value={inputContent}
              onChange={(e) => setInputContent(e.target.value)}
              disabled={isSending}
              className="flex-grow px-4 bg-surface border border-border-dev rounded-[8px] text-primary-dev text-[14px] focus:outline-none focus:border-accent-dev"
            />
            <Button
              type="submit"
              variant="primary"
              className="p-3"
              disabled={isSending}
            >
              <Send size={16} />
            </Button>
          </div>
        </form>
      </div>

    </div>
  );
}

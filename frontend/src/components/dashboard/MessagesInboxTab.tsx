'use client';

import React, { useState } from 'react';
import { API_BASE_URL } from '@/lib/api';
import { ContactMessageItem } from '@/lib/types';

interface MessagesInboxTabProps {
  messages: ContactMessageItem[];
  onRefresh: () => void;
  token: string | null;
}

export default function MessagesInboxTab({
  messages,
  onRefresh,
  token,
}: MessagesInboxTabProps) {
  const [filterStatus, setFilterStatus] = useState<'all' | 'new' | 'read' | 'archived'>('all');
  const [selectedMessage, setSelectedMessage] = useState<ContactMessageItem | null>(null);

  const handleUpdateStatus = async (msg: ContactMessageItem, newStatus: 'read' | 'archived' | 'new') => {
    const headers: Record<string, string> = {
      'Content-Type': 'application/json',
    };
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/messages/${msg.id}/`, {
        method: 'PATCH',
        headers,
        body: JSON.stringify({ status: newStatus }),
      });

      if (res.ok) {
        if (selectedMessage?.id === msg.id) {
          setSelectedMessage({ ...selectedMessage, status: newStatus });
        }
        onRefresh();
      }
    } catch {
      alert('Could not update status.');
    }
  };

  const handleDelete = async (msg: ContactMessageItem) => {
    if (!confirm(`Delete message from "${msg.name}"?`)) return;

    const headers: Record<string, string> = {};
    if (token) headers['Authorization'] = `Token ${token}`;

    try {
      const res = await fetch(`${API_BASE_URL}/dashboard/messages/${msg.id}/`, {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        if (selectedMessage?.id === msg.id) {
          setSelectedMessage(null);
        }
        onRefresh();
      }
    } catch {
      alert('Could not delete message.');
    }
  };

  const filteredMessages = messages.filter((m) => {
    if (filterStatus === 'all') return true;
    return m.status === filterStatus;
  });

  const unreadCount = messages.filter((m) => m.status === 'new').length;

  return (
    <div className="space-y-5">
      {/* Friendly Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
        <div>
          <div className="flex items-center space-x-2.5">
            <h1 className="text-xl sm:text-2xl font-serif font-bold text-hir-deep tracking-tight">
              Inquiries Inbox
            </h1>
            <span className="text-[11px] font-semibold px-2.5 py-0.5 rounded-full bg-hir-cream/70 text-hir-neutral-dark border border-hir-cream">
              {messages.length} Total
            </span>
          </div>
          <p className="text-xs text-hir-neutral mt-0.5">
            Stakeholder proposals, media production requests, and public correspondence.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className={`px-3 py-1 rounded-full text-xs font-bold ${
            unreadCount > 0
              ? 'bg-hir-gold text-[#1A1716] shadow-2xs'
              : 'bg-hir-cream/60 text-hir-neutral'
          }`}>
            {unreadCount} Unread Message{unreadCount === 1 ? '' : 's'}
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-3.5 sm:p-4 rounded-2xl border border-hir-cream flex flex-wrap items-center gap-1.5 shadow-2xs">
        <button
          type="button"
          onClick={() => setFilterStatus('all')}
          className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-center ${
            filterStatus === 'all'
              ? 'bg-hir-deep text-white shadow-xs'
              : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
          }`}
        >
          All Inquiries ({messages.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('new')}
          className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-center ${
            filterStatus === 'new'
              ? 'bg-hir-deep text-white shadow-xs'
              : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
          }`}
        >
          New ({unreadCount})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('read')}
          className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-center ${
            filterStatus === 'read'
              ? 'bg-hir-deep text-white shadow-xs'
              : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
          }`}
        >
          Read ({messages.filter((m) => m.status === 'read').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('archived')}
          className={`flex-1 sm:flex-initial px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-all text-center ${
            filterStatus === 'archived'
              ? 'bg-hir-deep text-white shadow-xs'
              : 'bg-hir-canvas text-hir-charcoal border border-hir-cream hover:bg-hir-cream/50'
          }`}
        >
          Archived ({messages.filter((m) => m.status === 'archived').length})
        </button>
      </div>

      {/* Messages Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-5 bg-white rounded-hir-card border border-hir-cream shadow-2xs overflow-hidden divide-y divide-hir-cream/60">
          {filteredMessages.length === 0 ? (
            <div className="p-12 text-center text-xs text-hir-neutral">
              No messages found in this folder.
            </div>
          ) : (
            filteredMessages.map((msg) => {
              const isSelected = selectedMessage?.id === msg.id;
              const isNew = msg.status === 'new';
              return (
                <div
                  key={msg.id}
                  onClick={() => setSelectedMessage(msg)}
                  className={`p-4 cursor-pointer transition-colors ${
                    isSelected
                      ? 'bg-hir-cream/40 border-l-4 border-l-hir-gold'
                      : 'hover:bg-hir-cream/20'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${isNew ? 'text-hir-deep' : 'text-hir-charcoal'}`}>
                      {msg.name}
                    </span>
                    <span className="text-[10px] text-hir-neutral font-mono">
                      {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ''}
                    </span>
                  </div>
                  <p className="text-xs font-semibold text-hir-charcoal truncate">
                    {msg.subject}
                  </p>
                  <p className="text-[11px] text-hir-neutral truncate mt-0.5">
                    {msg.message}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      isNew ? 'bg-hir-gold/20 text-hir-deep border border-hir-gold/30' : 'bg-hir-cream/60 text-hir-neutral'
                    }`}>
                      {msg.status}
                    </span>
                    <span className="text-[10px] text-hir-neutral font-mono truncate max-w-[140px]">
                      {msg.email}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Message Inspector */}
        <div className="lg:col-span-7 bg-white rounded-hir-card border border-hir-cream shadow-2xs p-6 sm:p-8">
          {selectedMessage ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b border-hir-cream pb-4">
                <div>
                  <h2 className="text-lg font-serif font-bold text-hir-deep">
                    {selectedMessage.subject}
                  </h2>
                  <div className="mt-1.5 flex flex-wrap items-center gap-x-4 text-xs text-hir-neutral">
                    <span>Sender: <strong className="text-hir-charcoal">{selectedMessage.name}</strong></span>
                    <span>Email: <a href={`mailto:${selectedMessage.email}`} className="text-hir-deep underline font-medium">{selectedMessage.email}</a></span>
                    {selectedMessage.phone && (
                      <span>Phone: <strong className="text-hir-charcoal">{selectedMessage.phone}</strong></span>
                    )}
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                  selectedMessage.status === 'new' ? 'bg-hir-gold/20 text-hir-deep border border-hir-gold/40' : 'bg-hir-cream/60 text-hir-neutral'
                }`}>
                  {selectedMessage.status}
                </span>
              </div>

              {/* Message Body */}
              <div className="p-5 rounded-hir-card bg-hir-canvas border border-hir-cream text-xs text-hir-charcoal leading-relaxed whitespace-pre-wrap font-sans">
                {selectedMessage.message}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hir-cream">
                <div className="flex items-center space-x-2">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                    className="px-4 py-2 rounded-hir-card text-xs font-semibold bg-hir-deep text-white shadow-sm hover:bg-hir-supporting transition-colors inline-flex items-center space-x-1.5"
                  >
                    <span>Reply via Email</span>
                  </a>
                  {selectedMessage.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage, 'read')}
                      className="px-3.5 py-2 rounded-hir-card text-xs font-medium bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream"
                    >
                      Mark as Read
                    </button>
                  )}
                  {selectedMessage.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage, 'archived')}
                      className="px-3.5 py-2 rounded-hir-card text-xs font-medium bg-hir-canvas hover:bg-hir-cream/50 text-hir-charcoal border border-hir-cream"
                    >
                      Archive
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(selectedMessage)}
                  className="px-3.5 py-2 rounded-hir-card text-xs font-medium bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200"
                >
                  Delete Message
                </button>
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-xs text-hir-neutral">
              Select an inquiry message from the list to view its full contents.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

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

  return (
    <div className="space-y-6">
      {/* Top Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 bg-white p-6 rounded-2xl border border-hir-sand/60 shadow-sm">
        <div>
          <h1 className="text-xl font-extrabold text-hir-charcoal tracking-tight">
            Contact Inquiries & Communications Inbox
          </h1>
          <p className="text-xs text-hir-slate mt-0.5">
            Stakeholder inquiries, production proposals, partnership requests, and media booking forms.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <span className="px-3 py-1 rounded-full text-xs font-bold bg-rose-100 text-rose-700">
            {messages.filter((m) => m.status === 'new').length} Unread Messages
          </span>
        </div>
      </div>

      {/* Filter Tabs */}
      <div className="bg-white p-4 rounded-xl border border-hir-sand/60 flex items-center space-x-2">
        <button
          type="button"
          onClick={() => setFilterStatus('all')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filterStatus === 'all'
              ? 'bg-hir-blue text-white'
              : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
          }`}
        >
          All ({messages.length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('new')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filterStatus === 'new'
              ? 'bg-rose-600 text-white'
              : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
          }`}
        >
          New / Unread ({messages.filter((m) => m.status === 'new').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('read')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filterStatus === 'read'
              ? 'bg-hir-blue text-white'
              : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
          }`}
        >
          Read ({messages.filter((m) => m.status === 'read').length})
        </button>
        <button
          type="button"
          onClick={() => setFilterStatus('archived')}
          className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors ${
            filterStatus === 'archived'
              ? 'bg-hir-blue text-white'
              : 'bg-hir-canvas text-hir-charcoal hover:bg-hir-sand/40'
          }`}
        >
          Archived ({messages.filter((m) => m.status === 'archived').length})
        </button>
      </div>

      {/* Messages Table & Detail View */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Messages List */}
        <div className="lg:col-span-5 bg-white rounded-2xl border border-hir-sand/60 shadow-sm overflow-hidden divide-y divide-hir-sand/30">
          {filteredMessages.length === 0 ? (
            <div className="p-12 text-center text-xs text-hir-slate">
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
                      ? 'bg-blue-50/70 border-l-4 border-hir-blue'
                      : 'hover:bg-hir-sand/15'
                  }`}
                >
                  <div className="flex items-center justify-between mb-1">
                    <span className={`text-xs font-bold ${isNew ? 'text-hir-blue' : 'text-hir-charcoal'}`}>
                      {msg.name}
                    </span>
                    <span className="text-[10px] text-hir-slate">
                      {msg.created_at ? new Date(msg.created_at).toLocaleDateString() : ''}
                    </span>
                  </div>
                  <p className="text-xs font-medium text-hir-charcoal truncate">
                    {msg.subject}
                  </p>
                  <p className="text-[11px] text-hir-slate truncate mt-0.5">
                    {msg.message}
                  </p>
                  <div className="mt-2 flex items-center justify-between">
                    <span className={`text-[9px] px-2 py-0.5 rounded-full font-bold uppercase ${
                      isNew ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                    }`}>
                      {msg.status}
                    </span>
                    <span className="text-[10px] text-hir-slate font-mono">
                      {msg.email}
                    </span>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Selected Message Inspector */}
        <div className="lg:col-span-7 bg-white rounded-2xl border border-hir-sand/60 shadow-sm p-6">
          {selectedMessage ? (
            <div className="space-y-6">
              <div className="flex items-start justify-between border-b border-hir-sand/40 pb-4">
                <div>
                  <h2 className="text-base font-bold text-hir-charcoal">
                    {selectedMessage.subject}
                  </h2>
                  <div className="mt-1 flex flex-wrap items-center gap-x-4 text-xs text-hir-slate">
                    <span>From: <strong className="text-hir-charcoal">{selectedMessage.name}</strong></span>
                    <span>Email: <a href={`mailto:${selectedMessage.email}`} className="text-hir-blue underline">{selectedMessage.email}</a></span>
                    {selectedMessage.phone && (
                      <span>Phone: <strong className="text-hir-charcoal">{selectedMessage.phone}</strong></span>
                    )}
                  </div>
                </div>
                <span className={`text-xs px-2.5 py-1 rounded-full font-bold uppercase ${
                  selectedMessage.status === 'new' ? 'bg-rose-100 text-rose-700' : 'bg-slate-100 text-slate-700'
                }`}>
                  {selectedMessage.status}
                </span>
              </div>

              {/* Message Body */}
              <div className="p-4 rounded-xl bg-hir-canvas border border-hir-sand/40 text-xs text-hir-charcoal leading-relaxed whitespace-pre-wrap font-sans">
                {selectedMessage.message}
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap items-center justify-between gap-3 pt-4 border-t border-hir-sand/40">
                <div className="flex items-center space-x-2">
                  <a
                    href={`mailto:${selectedMessage.email}?subject=Re: ${encodeURIComponent(selectedMessage.subject)}`}
                    className="px-3.5 py-2 rounded-xl text-xs font-bold bg-hir-blue text-white shadow hover:bg-hir-blue/90 transition-colors inline-flex items-center space-x-1.5"
                  >
                    <span>Reply via Email</span>
                  </a>
                  {selectedMessage.status !== 'read' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage, 'read')}
                      className="px-3 py-2 rounded-xl text-xs font-semibold bg-hir-canvas hover:bg-hir-sand/40 text-hir-charcoal"
                    >
                      Mark as Read
                    </button>
                  )}
                  {selectedMessage.status !== 'archived' && (
                    <button
                      type="button"
                      onClick={() => handleUpdateStatus(selectedMessage, 'archived')}
                      className="px-3 py-2 rounded-xl text-xs font-semibold bg-hir-canvas hover:bg-hir-sand/40 text-hir-charcoal"
                    >
                      Archive
                    </button>
                  )}
                </div>

                <button
                  type="button"
                  onClick={() => handleDelete(selectedMessage)}
                  className="px-3 py-2 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 hover:bg-rose-100"
                >
                  Delete Message
                </button>
              </div>
            </div>
          ) : (
            <div className="py-24 text-center text-xs text-hir-slate">
              Select a message from the list to view its details.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

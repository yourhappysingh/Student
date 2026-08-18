import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  Users, MessageSquare, Calendar, MapPin, 
  ExternalLink, Sparkles, Send, Heart, 
  Share2, ShieldCheck, Plus, CheckCircle2, UserCheck 
} from 'lucide-react';
import { CommunityPost } from '../types';

export const CommunityView: React.FC = () => {
  const { communityPosts, addCommunityPost, likeCommunityPost, studentProfile, user, triggerConfetti } = useApp();
  const [selectedTag, setSelectedTag] = useState<string>('All');
  const [newPostContent, setNewPostContent] = useState('');
  const [newPostTag, setNewPostTag] = useState('Housing');
  const [newPostCity, setNewPostCity] = useState('Manchester');

  const tags = ['All', 'Housing', 'Visa & CAS', 'Part-Time Jobs', 'Flights & Travel', 'Food & Groceries', 'Social & Events'];

  const filteredPosts = selectedTag === 'All'
    ? communityPosts
    : communityPosts.filter(p => p.tags.includes(selectedTag));

  const handlePostSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newPostContent.trim()) return;

    addCommunityPost({
      authorName: user?.name || studentProfile.name || 'Aditi Sharma',
      authorRole: 'Student (Sep 2025 Intake)',
      city: newPostCity,
      title: newPostContent.slice(0, 50) + (newPostContent.length > 50 ? '...' : ''),
      content: newPostContent.trim(),
      tags: [newPostTag, newPostCity]
    });

    setNewPostContent('');
    triggerConfetti();
  };

  const seniorMentors = [
    {
      name: 'Rohan Deshmukh',
      role: 'Alumnus & Software Engineer @ Revolut London',
      university: 'Imperial College London (MSc CS 2023)',
      specialty: 'Tech interviews, Tier 2 / Skilled Worker Sponsorship & London living',
      image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Pooja Iyer',
      role: 'Postgrad Student & Indian Society Secretary',
      university: 'University of Manchester (MSc Data Science 2024)',
      specialty: 'Curry Mile student housing, part-time jobs & NHS registration',
      image: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80',
      linkedin: 'https://linkedin.com'
    },
    {
      name: 'Karan Mehra',
      role: 'Investment Banking Analyst @ Barclays Birmingham',
      university: 'University of Birmingham (MSc Finance 2023)',
      specialty: 'Spring weeks, graduate schemes, and financial modeling',
      image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80',
      linkedin: 'https://linkedin.com'
    }
  ];

  return (
    <div className="p-4 sm:p-6 lg:p-8 space-y-8 bg-slate-50 min-h-screen">
      {/* Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-4">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-100 text-blue-800 text-xs font-bold uppercase tracking-wider mb-2">
              <Users className="w-3.5 h-3.5" />
              <span>Desi Students in the UK Network</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900">
              Community Hub & Senior Mentorship
            </h1>
            <p className="text-slate-600 text-xs sm:text-sm mt-1">
              Connect with fellow Indian students across London, Manchester, Birmingham, Leeds, and Edinburgh.
            </p>
          </div>
        </div>

        {/* Tags Bar */}
        <div className="flex gap-2 overflow-x-auto pt-2 no-scrollbar">
          {tags.map(t => (
            <button
              key={t}
              onClick={() => setSelectedTag(t)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold whitespace-nowrap transition-all ${
                selectedTag === t
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {t}
            </button>
          ))}
        </div>
      </div>

      {/* Senior Alumni Mentors Spotlight */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs space-y-5">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-xl font-extrabold text-slate-900 flex items-center gap-2">
              <UserCheck className="w-5 h-5 text-blue-600" />
              <span>Connect with Verified Indian Senior Mentors</span>
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Current student leaders & recent graduates working in top UK tech, finance, and engineering firms.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {seniorMentors.map((mentor, idx) => (
            <div
              key={idx}
              className="p-5 rounded-2xl border border-slate-200 bg-slate-50/50 hover:bg-white hover:border-blue-300 hover:shadow-md transition-all flex flex-col justify-between space-y-4"
            >
              <div className="space-y-3">
                <div className="flex items-center gap-3">
                  <img
                    src={mentor.image}
                    alt={mentor.name}
                    className="w-12 h-12 rounded-2xl object-cover border border-slate-200"
                  />
                  <div>
                    <h3 className="font-extrabold text-slate-900 text-sm leading-snug">{mentor.name}</h3>
                    <p className="text-[11px] text-blue-700 font-semibold">{mentor.role}</p>
                    <p className="text-[10px] text-slate-500">{mentor.university}</p>
                  </div>
                </div>

                <p className="text-xs text-slate-600 leading-relaxed bg-white p-3 rounded-xl border border-slate-100">
                  <strong>Mentoring topics:</strong> {mentor.specialty}
                </p>
              </div>

              <button
                onClick={() => alert(`Connecting with ${mentor.name} on LinkedIn...`)}
                className="w-full py-2 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-1.5 shadow-xs"
              >
                <span>Request 1-on-1 Chat</span>
                <ExternalLink className="w-3.5 h-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Main Forum Grid: Create Post + Feed */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left Feed */}
        <div className="lg:col-span-2 space-y-6">
          {/* Create Post Box */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="text-sm font-extrabold text-slate-900 flex items-center gap-2">
              <MessageSquare className="w-4 h-4 text-blue-600" />
              <span>Ask the UK Desi Community</span>
            </h3>

            <form onSubmit={handlePostSubmit} className="space-y-3">
              <textarea
                value={newPostContent}
                onChange={(e) => setNewPostContent(e.target.value)}
                placeholder="Ask about Indian grocers in Manchester, CAS release timelines, finding flatmates, or CV advice..."
                rows={3}
                className="w-full p-3.5 bg-slate-50 border border-slate-300 rounded-2xl text-xs sm:text-sm text-slate-900 focus:bg-white focus:ring-2 focus:ring-blue-500"
              />

              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2">
                  <select
                    value={newPostTag}
                    onChange={(e) => setNewPostTag(e.target.value)}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700"
                  >
                    <option>Housing</option>
                    <option>Visa & CAS</option>
                    <option>Part-Time Jobs</option>
                    <option>Flights & Travel</option>
                    <option>Food & Groceries</option>
                  </select>

                  <select
                    value={newPostCity}
                    onChange={(e) => setNewPostCity(e.target.value)}
                    className="px-3 py-1.5 bg-slate-50 border border-slate-300 rounded-xl text-xs font-semibold text-slate-700"
                  >
                    <option>Manchester</option>
                    <option>London</option>
                    <option>Leeds</option>
                    <option>Birmingham</option>
                    <option>Edinburgh</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-1.5 shadow-xs transition-colors"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>Post Discussion</span>
                </button>
              </div>
            </form>
          </div>

          {/* Posts List */}
          <div className="space-y-4">
            {filteredPosts.map(post => (
              <div
                key={post.id}
                className="bg-white rounded-3xl border border-slate-200 p-6 shadow-xs space-y-3 hover:border-blue-300 transition-all"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <div className="w-9 h-9 rounded-full bg-blue-100 text-blue-800 font-bold text-xs flex items-center justify-center">
                      {post.authorName[0]}
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-xs sm:text-sm">{post.authorName}</h4>
                      <p className="text-[10px] text-slate-400 font-medium">
                        {post.authorRole} • <span className="text-blue-600">{post.city}</span> • {post.createdAt}
                      </p>
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-1">
                    {post.tags.map((t, idx) => (
                      <span key={idx} className="px-2 py-0.5 rounded-full bg-slate-100 text-slate-600 text-[10px] font-semibold">
                        #{t}
                      </span>
                    ))}
                  </div>
                </div>

                <h3 className="font-extrabold text-slate-900 text-base">{post.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                  {post.content}
                </p>

                <div className="pt-2 border-t border-slate-100 flex items-center justify-between text-xs text-slate-500">
                  <button
                    onClick={() => likeCommunityPost(post.id)}
                    className="flex items-center gap-1.5 hover:text-rose-600 transition-colors"
                  >
                    <Heart className="w-4 h-4 text-rose-500" />
                    <span>{post.likes} Helpful</span>
                  </button>

                  <div className="flex items-center gap-1">
                    <MessageSquare className="w-4 h-4 text-slate-400" />
                    <span>{post.repliesCount} Answers</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right Sidebar: Upcoming Desi Events & WhatsApp Groups */}
        <div className="space-y-6">
          {/* Upcoming Student Events */}
          <div className="bg-white rounded-3xl p-6 border border-slate-200 shadow-xs space-y-4">
            <h3 className="font-extrabold text-slate-900 text-sm flex items-center gap-2">
              <Calendar className="w-4 h-4 text-purple-600" />
              <span>Upcoming UK Student Events</span>
            </h3>

            <div className="space-y-3 text-xs">
              <div className="p-3.5 bg-purple-50/60 rounded-2xl border border-purple-100 space-y-1">
                <span className="text-[10px] font-extrabold text-purple-800 uppercase">Virtual Webinar</span>
                <p className="font-bold text-slate-900">Pre-Departure Briefing & Visa FAQs</p>
                <p className="text-slate-500 text-[11px]">Sunday, 23 March • 6:30 PM IST</p>
              </div>

              <div className="p-3.5 bg-blue-50/60 rounded-2xl border border-blue-100 space-y-1">
                <span className="text-[10px] font-extrabold text-blue-800 uppercase">London Meetup</span>
                <p className="font-bold text-slate-900">Diwali Night & Networking in Central London</p>
                <p className="text-slate-500 text-[11px]">Saturday, 18 October • Kings Cross</p>
              </div>
            </div>
          </div>

          {/* WhatsApp Groups */}
          <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-md space-y-4">
            <h3 className="font-extrabold text-white text-sm">
              City Student WhatsApp Communities
            </h3>
            <p className="text-xs text-slate-300">
              Verified intake groups for flat-hunting, flight buddy pairings, and grocery bulk buys.
            </p>

            <div className="space-y-2 text-xs">
              {['Manchester Sep 2025 Intake', 'London Indian Students Club', 'Birmingham Postgrads 2025'].map((grp, i) => (
                <div key={i} className="p-3 bg-slate-800/80 rounded-xl flex items-center justify-between border border-slate-700">
                  <span className="font-medium text-slate-200">{grp}</span>
                  <button
                    onClick={() => alert(`Invitation link to ${grp}`)}
                    className="px-2.5 py-1 rounded-lg bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-[10px]"
                  >
                    Join
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

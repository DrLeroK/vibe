'use client';

import { useState, useEffect } from 'react';
import { reportApi } from '@/lib/api/endpoints';
import { Report } from '@/types';
import { 
  Flag, 
  AlertTriangle, 
  CheckCircle, 
  XCircle,
  Eye,
  Loader2,
  Clock,
  User,
  FileText,
  MessageCircle
} from 'lucide-react';
import toast from 'react-hot-toast';
import Link from 'next/link';

export default function ModeratorReportsPage() {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState<'all' | 'pending' | 'reviewed' | 'resolved'>('pending');

  useEffect(() => {
    loadReports();
  }, []);

  const loadReports = async () => {
    setIsLoading(true);
    try {
      const response = await reportApi.getReports();
      // Handle the response structure
      let reportsData = response.data || [];
      if (reportsData && reportsData.reports) {
        reportsData = reportsData.reports;
      }
      setReports(reportsData);
    } catch (error: any) {
      toast.error(error.message || 'Failed to load reports');
    } finally {
      setIsLoading(false);
    }
  };

  const handleResolveReport = async (reportId: string) => {
    try {
      await reportApi.resolve(reportId);
      toast.success('Report resolved');
      await loadReports();
    } catch (error: any) {
      toast.error(error.message || 'Failed to resolve report');
    }
  };

  const handleDismissReport = async (reportId: string) => {
    try {
      await reportApi.dismiss(reportId);
      toast.success('Report dismissed');
      await loadReports();
    } catch (error: any) {
      toast.error(error.message || 'Failed to dismiss report');
    }
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case 'pending':
        return <span className="px-2 py-0.5 text-xs bg-yellow-500/20 text-yellow-600 rounded-full flex items-center gap-1">
          <Clock className="w-3 h-3" /> Pending
        </span>;
      case 'reviewed':
        return <span className="px-2 py-0.5 text-xs bg-blue-500/20 text-blue-500 rounded-full flex items-center gap-1">
          <Eye className="w-3 h-3" /> Reviewed
        </span>;
      case 'resolved':
        return <span className="px-2 py-0.5 text-xs bg-green-500/20 text-green-500 rounded-full flex items-center gap-1">
          <CheckCircle className="w-3 h-3" /> Resolved
        </span>;
      case 'dismissed':
        return <span className="px-2 py-0.5 text-xs bg-gray-500/20 text-gray-500 rounded-full flex items-center gap-1">
          <XCircle className="w-3 h-3" /> Dismissed
        </span>;
      default:
        return null;
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'post':
        return <FileText className="w-4 h-4" />;
      case 'comment':
        return <MessageCircle className="w-4 h-4" />;
      case 'user':
        return <User className="w-4 h-4" />;
      default:
        return <Flag className="w-4 h-4" />;
    }
  };

  const filteredReports = reports.filter(r => filter === 'all' ? true : r.status === filter);

  const counts = {
    all: reports.length,
    pending: reports.filter(r => r.status === 'pending').length,
    reviewed: reports.filter(r => r.status === 'reviewed').length,
    resolved: reports.filter(r => r.status === 'resolved' || r.status === 'dismissed').length,
  };

  if (isLoading) {
    return (
      <div className="max-w-7xl mx-auto px-4 py-8 flex items-center justify-center min-h-[60vh]">
        <Loader2 className="w-8 h-8 animate-spin text-purple-500" />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 py-8">
      <div className="flex items-center gap-3 mb-6">
        <Flag className="w-8 h-8 text-purple-500" />
        <div>
          <h1 className="text-2xl font-bold text-primary">Reported Content</h1>
          <p className="text-secondary">Review and manage user reports</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`bg-card rounded-2xl border border-color p-4 text-center hover:border-purple-500/30 transition-all ${
            filter === 'all' ? 'border-purple-500/50 bg-purple-500/5' : ''
          }`}
        >
          <p className="text-2xl font-bold text-primary">{counts.all}</p>
          <p className="text-sm text-secondary">All Reports</p>
        </button>
        <button
          onClick={() => setFilter('pending')}
          className={`bg-card rounded-2xl border border-color p-4 text-center hover:border-purple-500/30 transition-all ${
            filter === 'pending' ? 'border-purple-500/50 bg-purple-500/5' : ''
          }`}
        >
          <p className="text-2xl font-bold text-yellow-500">{counts.pending}</p>
          <p className="text-sm text-secondary">Pending</p>
        </button>
        <button
          onClick={() => setFilter('reviewed')}
          className={`bg-card rounded-2xl border border-color p-4 text-center hover:border-purple-500/30 transition-all ${
            filter === 'reviewed' ? 'border-purple-500/50 bg-purple-500/5' : ''
          }`}
        >
          <p className="text-2xl font-bold text-blue-500">{counts.reviewed}</p>
          <p className="text-sm text-secondary">Reviewed</p>
        </button>
        <button
          onClick={() => setFilter('resolved')}
          className={`bg-card rounded-2xl border border-color p-4 text-center hover:border-purple-500/30 transition-all ${
            filter === 'resolved' ? 'border-purple-500/50 bg-purple-500/5' : ''
          }`}
        >
          <p className="text-2xl font-bold text-green-500">{counts.resolved}</p>
          <p className="text-sm text-secondary">Resolved</p>
        </button>
      </div>

      {filteredReports.length === 0 ? (
        <div className="text-center py-12">
          <CheckCircle className="w-12 h-12 mx-auto mb-4 text-green-500/30" />
          <p className="text-lg font-medium text-primary">No {filter} reports</p>
          <p className="text-sm text-secondary mt-1">All reports have been handled</p>
        </div>
      ) : (
        <div className="space-y-4">
          {filteredReports.map((report) => (
            <div key={report.id} className="bg-card rounded-2xl border border-color p-4 hover:border-purple-500/30 transition-all">
              <div className="flex items-start justify-between">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2 flex-wrap">
                    <span className="flex items-center gap-1 text-sm font-medium text-primary">
                      {getTypeIcon(report.type)}
                      Report #{report.id.slice(0, 8)}
                    </span>
                    {getStatusBadge(report.status)}
                    <span className="text-xs text-secondary ml-auto">
                      {new Date(report.createdAt).toLocaleDateString()} at {new Date(report.createdAt).toLocaleTimeString()}
                    </span>
                  </div>
                  
                  <div className="bg-secondary/30 rounded-lg p-3 mb-3">
                    <p className="text-sm text-primary">{report.targetContent || report.content}</p>
                  </div>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-secondary">
                    <span className="flex items-center gap-1">
                      <User className="w-3 h-3" />
                      Reported by: <span className="text-primary">{report.reporter?.fullName || report.reportedBy || 'Unknown'}</span>
                    </span>
                    <span className="flex items-center gap-1">
                      <Flag className="w-3 h-3" />
                      Target: <span className="text-primary">{report.targetAuthor || report.author || 'Unknown'}</span>
                    </span>
                    <span className="flex items-center gap-1 col-span-full">
                      <AlertTriangle className="w-3 h-3 text-yellow-500" />
                      Reason: <span className="text-primary">{report.reason}</span>
                    </span>
                  </div>
                </div>
                
                {report.status === 'pending' && (
                  <div className="flex flex-col gap-2 ml-4">
                    <button
                      onClick={() => handleResolveReport(report.id)}
                      className="px-3 py-1.5 bg-green-500/10 text-green-500 rounded-lg hover:bg-green-500/20 transition-colors text-sm flex items-center gap-1"
                    >
                      <CheckCircle className="w-3 h-3" />
                      Resolve
                    </button>
                    <button
                      onClick={() => handleDismissReport(report.id)}
                      className="px-3 py-1.5 bg-red-500/10 text-red-500 rounded-lg hover:bg-red-500/20 transition-colors text-sm flex items-center gap-1"
                    >
                      <XCircle className="w-3 h-3" />
                      Dismiss
                    </button>
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

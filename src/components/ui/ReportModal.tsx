'use client';

import { useState } from 'react';
import { X, Flag, AlertTriangle, Loader2 } from 'lucide-react';
import { reportApi } from '@/lib/api/endpoints';
import toast from 'react-hot-toast';

interface ReportModalProps {
  isOpen: boolean;
  onClose: () => void;
  targetId: string;
  targetType: 'post' | 'comment' | 'user';
  targetName?: string;
}

const REPORT_REASONS = [
  { value: 'spam', label: 'Spam or misleading' },
  { value: 'inappropriate', label: 'Inappropriate content' },
  { value: 'harassment', label: 'Harassment or bullying' },
  { value: 'hate_speech', label: 'Hate speech' },
  { value: 'violence', label: 'Violence or harm' },
  { value: 'impersonation', label: 'Impersonation' },
];

export function ReportModal({ isOpen, onClose, targetId, targetType, targetName }: ReportModalProps) {
  const [selectedReason, setSelectedReason] = useState('');
  const [description, setDescription] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!selectedReason) {
      toast.error('Please select a reason');
      return;
    }

    setIsSubmitting(true);
    try {
      await reportApi.create({
        targetId,
        type: targetType,
        reason: selectedReason,
        description: description || undefined,
      });
      toast.success('Report submitted!');
      onClose();
      setSelectedReason('');
      setDescription('');
    } catch (error: any) {
      toast.error(error.message || 'Failed to submit report');
    } finally {
      setIsSubmitting(false);
    }
  };

  const getTypeLabel = () => {
    switch (targetType) {
      case 'post': return 'Post';
      case 'comment': return 'Comment';
      case 'user': return 'User';
      default: return 'Content';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm" onClick={onClose}>
      <div className="bg-card rounded-2xl border border-color w-full max-w-md p-5 animate-slide-up max-h-[90vh] overflow-y-auto" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-2">
            <div className="p-1.5 rounded-lg bg-red-500/10">
              <Flag className="w-4 h-4 text-red-500" />
            </div>
            <h2 className="text-lg font-bold text-primary">Report {getTypeLabel()}</h2>
          </div>
          <button
            onClick={onClose}
            className="p-1 rounded-lg hover:bg-secondary transition-colors"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {targetName && (
          <p className="text-xs text-secondary mb-3">
            Reporting: <span className="text-primary font-medium">{targetName}</span>
          </p>
        )}

        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-sm font-medium text-primary block mb-1.5">
              Reason
            </label>
            <div className="grid grid-cols-1 gap-1.5">
              {REPORT_REASONS.map((reason) => (
                <label
                  key={reason.value}
                  className={`flex items-center gap-2.5 p-2 rounded-lg border cursor-pointer transition-all text-sm ${
                    selectedReason === reason.value
                      ? 'border-red-500 bg-red-500/5'
                      : 'border-color hover:border-red-500/30'
                  }`}
                >
                  <input
                    type="radio"
                    name="reason"
                    value={reason.value}
                    checked={selectedReason === reason.value}
                    onChange={(e) => setSelectedReason(e.target.value)}
                    className="w-3.5 h-3.5 text-red-500 focus:ring-red-500 flex-shrink-0"
                  />
                  <span className="text-primary">{reason.label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-primary block mb-1">
              Details <span className="text-xs text-secondary">(optional)</span>
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Add more context..."
              className="w-full px-3 py-1.5 bg-secondary text-primary border border-color rounded-lg focus:ring-2 focus:ring-red-500 focus:border-transparent transition-all text-sm min-h-[60px] resize-none"
            />
          </div>

          <div className="flex items-start gap-2 p-2 bg-yellow-500/5 border border-yellow-500/20 rounded-lg">
            <AlertTriangle className="w-3.5 h-3.5 text-yellow-500 flex-shrink-0 mt-0.5" />
            <p className="text-[11px] text-secondary">
              False reporting may result in account restrictions.
            </p>
          </div>

          <div className="flex gap-2 pt-2 border-t border-color">
            <button
              type="submit"
              disabled={isSubmitting || !selectedReason}
              className="flex-1 py-2 bg-red-500 text-white font-medium rounded-lg hover:bg-red-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 text-sm"
            >
              {isSubmitting ? (
                <>
                  <Loader2 className="w-4 h-4 animate-spin" />
                  Submitting...
                </>
              ) : (
                <>
                  <Flag className="w-3.5 h-3.5" />
                  Submit
                </>
              )}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 bg-secondary text-primary rounded-lg hover:bg-card transition-colors border border-color text-sm"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

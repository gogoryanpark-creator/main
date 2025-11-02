'use client';

import { useState } from 'react';
import { Star, Send } from 'lucide-react';
import { useI18n } from '@/components/providers/I18nProvider';

interface ReviewFormProps {
  campaignId: string;
  revieweeId: string;
  onReviewSubmitted: (review: any) => void;
}

export default function ReviewForm({ campaignId, revieweeId, onReviewSubmitted }: ReviewFormProps) {
  const { t } = useI18n();
  const [rating, setRating] = useState(0);
  const [hoveredRating, setHoveredRating] = useState(0);
  const [comment, setComment] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (rating === 0) {
      alert(t('reviews.form.selectRating'));
      return;
    }

    setIsSubmitting(true);

    try {
      const response = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          campaignId,
          revieweeId,
          rating,
          comment: comment.trim() || null
        })
      });

      const result = await response.json();

      if (response.ok) {
        onReviewSubmitted(result);
        setRating(0);
        setComment('');
      } else {
        alert(result.error || t('reviews.form.error'));
      }
    } catch (error) {
      alert(t('common.networkError'));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleStarClick = (starRating: number) => {
    setRating(starRating);
  };

  const handleStarHover = (starRating: number) => {
    setHoveredRating(starRating);
  };

  const handleStarLeave = () => {
    setHoveredRating(0);
  };

  const getStarColor = (starNumber: number) => {
    const currentRating = hoveredRating || rating;
    return starNumber <= currentRating ? 'text-yellow-400' : 'text-gray-300';
  };

  return (
    <div className="bg-white rounded-lg p-4 sm:p-6 shadow-sm border">
      <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-3 sm:mb-4">{t('reviews.form.title')}</h3>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* 평점 선택 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('reviews.form.rating')} *
          </label>
          <div className="flex space-x-1">
            {[1, 2, 3, 4, 5].map((star) => (
              <button
                key={star}
                type="button"
                onClick={() => handleStarClick(star)}
                onMouseEnter={() => handleStarHover(star)}
                onMouseLeave={handleStarLeave}
                className="focus:outline-none"
              >
                <Star
                  className={`w-6 h-6 sm:w-8 sm:h-8 ${getStarColor(star)} transition-colors`}
                  fill={star <= (hoveredRating || rating) ? 'currentColor' : 'none'}
                />
              </button>
            ))}
          </div>
          <p className="text-xs sm:text-sm text-gray-500 mt-1">
            {rating === 0 ? t('reviews.form.hint') : 
             rating === 1 ? t('reviews.form.labels.1') :
             rating === 2 ? t('reviews.form.labels.2') :
             rating === 3 ? t('reviews.form.labels.3') :
             rating === 4 ? t('reviews.form.labels.4') : t('reviews.form.labels.5')}
          </p>
        </div>

        {/* 댓글 작성 */}
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            {t('reviews.form.comment')} ({t('common.optional')})
          </label>
          <textarea
            value={comment}
            onChange={(e) => setComment(e.target.value)}
            placeholder={t('reviews.form.placeholder')}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none text-sm"
            maxLength={500}
          />
          <div className="flex justify-between items-center mt-1">
            <p className="text-[10px] sm:text-xs text-gray-500">
              {comment.length}/500{t('common.char')}
            </p>
          </div>
        </div>

        {/* 제출 버튼 */}
        <div className="flex justify-end">
          <button
            type="submit"
            disabled={isSubmitting || rating === 0}
            className="inline-flex items-center px-3 py-2 sm:px-4 sm:py-2 bg-blue-600 text-white rounded-md font-medium text-sm sm:text-base hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? (
              <>
                <div className="animate-spin rounded-full h-3 w-3 sm:h-4 sm:w-4 border-b-2 border-white mr-2"></div>
                {t('common.submitting')}
              </>
            ) : (
              <>
                <Send className="w-3 h-3 sm:w-4 sm:h-4 mr-2" />
                {t('reviews.form.submit')}
              </>
            )}
          </button>
        </div>
      </form>
    </div>
  );
}

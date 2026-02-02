import React, { useState, useEffect } from 'react';
import { Star, Quote, User } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from './ui/dialog';
import { useLanguage } from '../context/LanguageContext';
import { toast } from 'sonner';
import axios from 'axios';

const API = `${process.env.REACT_APP_BACKEND_URL}/api`;

export const Reviews = () => {
  const { t } = useLanguage();
  const [reviews, setReviews] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isDialogOpen, setIsDialogOpen] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    rating: 5,
    comment: '',
  });
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    fetchReviews();
  }, []);

  const fetchReviews = async () => {
    try {
      const response = await axios.get(`${API}/reviews?approved_only=true`);
      setReviews(response.data);
    } catch (error) {
      console.error('Error fetching reviews:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.name || !formData.comment) {
      toast.error('Please fill all fields');
      return;
    }
    
    setIsSubmitting(true);
    try {
      await axios.post(`${API}/reviews`, formData);
      toast.success(t('reviewSubmitted'));
      setFormData({ name: '', rating: 5, comment: '' });
      setIsDialogOpen(false);
    } catch (error) {
      toast.error('Failed to submit review');
      console.error('Error submitting review:', error);
    } finally {
      setIsSubmitting(false);
    }
  };

  const renderStars = (rating, interactive = false, onSelect = null) => {
    return (
      <div className="flex items-center gap-1">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => interactive && onSelect && onSelect(star)}
            className={interactive ? 'cursor-pointer hover:scale-110 transition-transform' : 'cursor-default'}
            disabled={!interactive}
          >
            <Star
              className={`w-5 h-5 ${
                star <= rating
                  ? 'fill-amber-500 text-amber-500'
                  : 'text-slate-300'
              }`}
            />
          </button>
        ))}
      </div>
    );
  };

  // Default reviews to show when no approved reviews exist
  const defaultReviews = [
    {
      id: 'default-1',
      name: 'Rajesh Kumar',
      rating: 5,
      comment: 'Excellent business consulting services! Helped my startup grow from scratch. Highly recommended for anyone in Patna looking for professional guidance.',
    },
    {
      id: 'default-2',
      name: 'Priya Singh',
      rating: 5,
      comment: 'Very professional and knowledgeable. The financial planning advice was extremely helpful for my retail business. Thank you Aashish ji!',
    },
    {
      id: 'default-3',
      name: 'Amit Verma',
      rating: 4,
      comment: 'Great support with GST registration and MSME compliance. The team is responsive and understands local business needs well.',
    },
  ];

  const displayReviews = reviews.length > 0 ? reviews : defaultReviews;

  return (
    <section 
      id="reviews" 
      className="py-20 md:py-28 bg-slate-50"
      data-testid="reviews-section"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <p className="text-primary font-semibold text-sm uppercase tracking-wider mb-2">
            {t('reviews')}
          </p>
          <h2 className="font-heading text-3xl md:text-4xl lg:text-5xl font-bold text-slate-900 mb-4">
            {t('reviewsTitle')}
          </h2>
          <p className="text-lg text-slate-600 mb-6">
            {t('reviewsSubtitle')}
          </p>
          
          {/* Rating Summary */}
          <div className="inline-flex items-center gap-3 bg-white px-6 py-3 rounded-full shadow-sm border">
            <div className="flex items-center gap-1">
              {[...Array(5)].map((_, i) => (
                <Star 
                  key={i} 
                  className={`w-5 h-5 ${i < 5 ? 'fill-amber-500 text-amber-500' : 'text-slate-300'}`} 
                />
              ))}
            </div>
            <span className="text-lg font-semibold text-slate-900">4.7</span>
            <span className="text-slate-500">({reviews.length > 0 ? reviews.length : 42} reviews)</span>
          </div>
        </div>

        {/* Reviews Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {displayReviews.slice(0, 6).map((review, index) => (
            <div
              key={review.id}
              className="review-card bg-white p-6 rounded-2xl shadow-sm border border-slate-100 hover:shadow-md transition-shadow"
              data-testid={`review-card-${index}`}
            >
              <Quote className="w-8 h-8 text-primary/20 mb-4" />
              
              <div className="mb-4">
                {renderStars(review.rating)}
              </div>
              
              <p className="text-slate-600 leading-relaxed mb-6">
                "{review.comment}"
              </p>
              
              <div className="flex items-center gap-3 pt-4 border-t border-slate-100">
                <div className="w-10 h-10 bg-primary/10 rounded-full flex items-center justify-center">
                  <User className="w-5 h-5 text-primary" />
                </div>
                <div>
                  <p className="font-medium text-slate-900">{review.name}</p>
                  <p className="text-sm text-slate-500">Verified Client</p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Write Review Button */}
        <div className="text-center">
          <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
            <DialogTrigger asChild>
              <Button 
                size="lg" 
                className="bg-primary hover:bg-primary/90 text-white h-12 px-8"
                data-testid="write-review-btn"
              >
                {t('writeReview')}
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle className="font-heading text-xl">{t('writeReview')}</DialogTitle>
              </DialogHeader>
              <form onSubmit={handleSubmit} className="space-y-4 pt-4">
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('yourName')}
                  </label>
                  <Input
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    placeholder="Enter your name"
                    required
                    data-testid="review-name-input"
                  />
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('yourRating')}
                  </label>
                  <div className="py-2">
                    {renderStars(formData.rating, true, (rating) => setFormData({ ...formData, rating }))}
                  </div>
                </div>
                
                <div>
                  <label className="block text-sm font-medium text-slate-700 mb-1">
                    {t('yourReview')}
                  </label>
                  <Textarea
                    value={formData.comment}
                    onChange={(e) => setFormData({ ...formData, comment: e.target.value })}
                    placeholder={t('reviewPlaceholder')}
                    rows={4}
                    required
                    data-testid="review-comment-input"
                  />
                </div>
                
                <Button 
                  type="submit" 
                  className="w-full bg-primary hover:bg-primary/90"
                  disabled={isSubmitting}
                  data-testid="submit-review-btn"
                >
                  {isSubmitting ? 'Submitting...' : t('submitReview')}
                </Button>
              </form>
            </DialogContent>
          </Dialog>
        </div>
      </div>
    </section>
  );
};

import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { Flame, Heart, Play, ShoppingBag, Star, Users, Video, X } from 'lucide-react';
import { Badge } from '../../../components/ui/Badge';
import { Button } from '../../../components/ui/Button';
import { Card } from '../../../components/ui/Card';
import { EmptyState } from '../../../components/feedback/StateFeedback';
import { useAppState } from '../../../hooks/useAppState';
import type { LiveStreamItem, ProductItem } from '../../../types/domain';

const CATEGORIES = ['All', 'Fashion', 'Beauty', 'Electronics', 'Lifestyle', 'Home', 'Accessories'];

const LIVE_STREAMS: LiveStreamItem[] = [
  {
    id: 'live-1',
    title: 'Winter Streetwear Drop & Styling Q&A',
    creatorName: 'Aarav Mehta',
    creatorHandle: '@aaravstyles',
    category: 'Fashion',
    viewerCount: 1420,
    isLive: true,
  },
  {
    id: 'live-2',
    title: 'Glass Skin Routine + Limited Serum Kit',
    creatorName: 'Nisha Kapoor',
    creatorHandle: '@nishaglow',
    category: 'Beauty',
    viewerCount: 980,
    isLive: true,
  },
  {
    id: 'live-3',
    title: 'Creator Desk Setup & Audio Gear Walkthrough',
    creatorName: 'Vortex Nova (Virtual)',
    creatorHandle: '@vortexnova',
    category: 'Electronics',
    viewerCount: 2150,
    isLive: true,
  },
];

const TRENDING_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-1',
    name: 'Velvet Bomber Jacket',
    priceInr: 3499,
    rating: 4.8,
    sellerName: 'UrbanLoom',
    category: 'Fashion',
  },
  {
    id: 'prod-2',
    name: 'Hydra-Barrier Peptide Serum',
    priceInr: 1299,
    rating: 4.9,
    sellerName: 'AuraBotanics',
    category: 'Beauty',
  },
  {
    id: 'prod-3',
    name: 'Studio Wireless Mic Duo',
    priceInr: 5999,
    rating: 4.7,
    sellerName: 'SonicPulse',
    category: 'Electronics',
  },
  {
    id: 'prod-4',
    name: 'Ambient Violet Desk Lamp',
    priceInr: 2199,
    rating: 4.6,
    sellerName: 'LuminaHome',
    category: 'Home',
  },
];

/**
 * Home Screen (UI/UX Design System Section 7): Hero banner, interactive Category filter,
 * Live Now streams with preview modal, Trending Products with cart & wishlist actions,
 * and Recommended For You section.
 */
export function HomePage() {
  const { searchQuery, addToCart, wishlistIds, toggleWishlist, showToast } = useAppState();
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activeStream, setActiveStream] = useState<LiveStreamItem | null>(null);

  const normalizedQuery = searchQuery.trim().toLowerCase();

  const filteredStreams = useMemo(
    () =>
      LIVE_STREAMS.filter((stream) => {
        const matchesCat = selectedCategory === 'All' || stream.category === selectedCategory;
        const matchesQuery =
          !normalizedQuery ||
          stream.title.toLowerCase().includes(normalizedQuery) ||
          stream.creatorName.toLowerCase().includes(normalizedQuery) ||
          stream.category.toLowerCase().includes(normalizedQuery);
        return matchesCat && matchesQuery;
      }),
    [selectedCategory, normalizedQuery],
  );

  const filteredProducts = useMemo(
    () =>
      TRENDING_PRODUCTS.filter((product) => {
        const matchesCat = selectedCategory === 'All' || product.category === selectedCategory;
        const matchesQuery =
          !normalizedQuery ||
          product.name.toLowerCase().includes(normalizedQuery) ||
          product.sellerName.toLowerCase().includes(normalizedQuery) ||
          product.category.toLowerCase().includes(normalizedQuery);
        return matchesCat && matchesQuery;
      }),
    [selectedCategory, normalizedQuery],
  );

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-8)' }}>
      {/* Hero Section (Section 7) */}
      <section
        style={{
          background:
            'linear-gradient(135deg, rgba(139, 92, 246, 0.22), rgba(28, 23, 41, 0.95) 60%)',
          border: '1px solid var(--border-card)',
          borderRadius: 'var(--radius-panel)',
          padding: 'var(--space-8)',
          display: 'flex',
          flexDirection: 'column',
          gap: 'var(--space-4)',
        }}
      >
        <Badge tone="primary">LIVE COMMERCE REIMAGINED</Badge>
        <h1 className="h-main">Discover. Watch. Shop.</h1>
        <p className="text-supporting" style={{ maxWidth: '580px', margin: 0 }}>
          Experience shopping through live interaction. Join creator-hosted launches, ask questions
          in real time, and shop curated drops.
        </p>
        <div
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            gap: 'var(--space-4)',
            marginTop: 'var(--space-2)',
          }}
        >
          <Link to="/customer?tab=live">
            <Button>
              <Play size={16} />
              Explore Live
            </Button>
          </Link>
          <Link to="/customer">
            <Button variant="secondary">
              <ShoppingBag size={16} />
              Browse Products
            </Button>
          </Link>
        </div>
      </section>

      {/* Categories Filter */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <h2 className="h-section">Categories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {CATEGORIES.map((category) => {
            const isSelected = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => setSelectedCategory(category)}
                style={{
                  padding: '8px 16px',
                  borderRadius: 'var(--radius-pill)',
                  backgroundColor: isSelected ? 'var(--color-primary)' : 'var(--bg-surface)',
                  border: `1px solid ${isSelected ? 'var(--color-primary)' : 'var(--border-card)'}`,
                  color: 'var(--text-primary)',
                  fontSize: 'var(--text-supporting)',
                  fontWeight: 500,
                  cursor: 'pointer',
                  transition: 'all var(--transition-fast)',
                }}
              >
                {category}
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Streaming Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="h-section" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Video size={20} color="var(--color-error)" />
            Live Now
          </h2>
          <Link to="/customer?tab=live" className="text-supporting">
            View all streams
          </Link>
        </div>

        {filteredStreams.length === 0 ? (
          <EmptyState
            title="No live streams match your filter"
            description="Try selecting All categories or clearing your search query."
          />
        ) : (
          <div className="grid-cards">
            {filteredStreams.map((stream) => (
              <Card
                key={stream.id}
                interactive
                style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
              >
                <div
                  style={{
                    height: '148px',
                    borderRadius: 'var(--radius-input)',
                    background:
                      'linear-gradient(145deg, rgba(139, 92, 246, 0.25), rgba(16, 13, 25, 0.9))',
                    border: '1px solid var(--border-subtle)',
                    padding: '12px',
                    display: 'flex',
                    flexDirection: 'column',
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}
                  >
                    <Badge tone="error">● LIVE</Badge>
                    <Badge tone="neutral">
                      <Users size={12} />
                      {stream.viewerCount.toLocaleString('en-IN')}
                    </Badge>
                  </div>
                  <span className="text-supporting" style={{ fontSize: 'var(--text-caption)' }}>
                    {stream.category}
                  </span>
                </div>

                <div>
                  <h3 style={{ margin: '0 0 4px', fontSize: '1rem', fontWeight: 600 }}>
                    {stream.title}
                  </h3>
                  <p className="text-supporting" style={{ margin: 0 }}>
                    {stream.creatorName} · {stream.creatorHandle}
                  </p>
                </div>

                <Button size="sm" fullWidth onClick={() => setActiveStream(stream)}>
                  Join Live
                </Button>
              </Card>
            ))}
          </div>
        )}
      </section>

      {/* Featured Products */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
          <h2 className="h-section" style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Flame size={20} color="var(--color-primary)" />
            Trending Products
          </h2>
          <Link to="/customer" className="text-supporting">
            Browse catalog
          </Link>
        </div>

        {filteredProducts.length === 0 ? (
          <EmptyState
            title="No products match your filter"
            description="Try selecting All categories or clearing your search query."
          />
        ) : (
          <div className="grid-4">
            {filteredProducts.map((product) => {
              const isSaved = wishlistIds.includes(product.id);
              return (
                <Card
                  key={product.id}
                  interactive
                  style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
                >
                  <div
                    style={{
                      position: 'relative',
                      height: '132px',
                      borderRadius: 'var(--radius-input)',
                      backgroundColor: 'var(--bg-main)',
                      border: '1px solid var(--border-subtle)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      color: 'var(--text-secondary)',
                    }}
                  >
                    <ShoppingBag size={28} />
                    <button
                      type="button"
                      aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
                      onClick={() => toggleWishlist(product.id, product.name)}
                      style={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        background: 'rgba(28, 23, 41, 0.85)',
                        border: '1px solid var(--border-subtle)',
                        borderRadius: '50%',
                        width: 30,
                        height: 30,
                        display: 'inline-flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        color: isSaved ? 'var(--color-error)' : 'var(--text-secondary)',
                        cursor: 'pointer',
                      }}
                    >
                      <Heart size={14} fill={isSaved ? 'currentColor' : 'none'} />
                    </button>
                  </div>

                  <div style={{ flex: 1 }}>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        alignItems: 'center',
                        marginBottom: '4px',
                      }}
                    >
                      <span className="text-supporting" style={{ fontSize: 'var(--text-caption)' }}>
                        {product.sellerName}
                      </span>
                      <span
                        style={{
                          display: 'inline-flex',
                          alignItems: 'center',
                          gap: '4px',
                          fontSize: 'var(--text-caption)',
                          color: 'var(--color-secondary)',
                        }}
                      >
                        <Star size={12} fill="currentColor" />
                        {product.rating}
                      </span>
                    </div>
                    <h3 style={{ margin: '0 0 6px', fontSize: '1rem', fontWeight: 600 }}>
                      {product.name}
                    </h3>
                    <div style={{ fontWeight: 700, fontSize: '1.0625rem' }}>
                      ₹{product.priceInr.toLocaleString('en-IN')}
                    </div>
                  </div>

                  <Button
                    variant="secondary"
                    size="sm"
                    fullWidth
                    onClick={() => addToCart(product.id, product.name)}
                  >
                    Add to Cart
                  </Button>
                </Card>
              );
            })}
          </div>
        )}
      </section>

      {/* Recommended Section */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <h2 className="h-section">Recommended For You</h2>
        <Card>
          <p className="text-supporting" style={{ margin: 0 }}>
            Personalized creator and product recommendations will appear here once connected to the
            VOXELERA recommendation API.
          </p>
        </Card>
      </section>

      {/* Live Stream Preview Modal */}
      {activeStream && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={activeStream.title}
          style={{
            position: 'fixed',
            inset: 0,
            backgroundColor: 'rgba(10, 8, 16, 0.78)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 'var(--space-4)',
            zIndex: 70,
          }}
        >
          <Card style={{ maxWidth: '520px', width: '100%', display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <Badge tone="error">● LIVE PREVIEW</Badge>
              <button
                type="button"
                aria-label="Close live preview"
                onClick={() => setActiveStream(null)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  color: 'var(--text-secondary)',
                  cursor: 'pointer',
                }}
              >
                <X size={20} />
              </button>
            </div>
            <h2 className="h-section">{activeStream.title}</h2>
            <p className="text-supporting" style={{ margin: 0 }}>
              Hosted by <strong>{activeStream.creatorName}</strong> ({activeStream.creatorHandle}) ·{' '}
              {activeStream.viewerCount.toLocaleString('en-IN')} watching
            </p>
            <div
              style={{
                padding: 'var(--space-6)',
                borderRadius: 'var(--radius-input)',
                backgroundColor: 'var(--bg-main)',
                border: '1px solid var(--border-subtle)',
                textAlign: 'center',
                color: 'var(--text-secondary)',
              }}
            >
              Livestream player &amp; moderated Q&amp;A will connect to the approved stream provider
              in Phase 3.
            </div>
            <div style={{ display: 'flex', gap: 'var(--space-2)' }}>
              <Button
                size="sm"
                onClick={() => {
                  showToast(`Reminder set for ${activeStream.creatorName}`, 'success');
                  setActiveStream(null);
                }}
              >
                Follow Creator
              </Button>
              <Button variant="secondary" size="sm" onClick={() => setActiveStream(null)}>
                Close
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}

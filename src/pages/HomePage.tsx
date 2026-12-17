import { Link } from 'react-router-dom';
import { Flame, Play, ShoppingBag, Star, Users, Video } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import type { LiveStreamItem, ProductItem } from '../types/domain';

const CATEGORIES = ['Fashion', 'Beauty', 'Electronics', 'Lifestyle', 'Home', 'Accessories'];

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
 * Home Screen (UI/UX Design System Section 7): Hero banner, Categories,
 * Live Now streams, Trending Products, and Recommended For You sections.
 */
export function HomePage() {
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
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-4)', marginTop: 'var(--space-2)' }}>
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

      {/* Categories */}
      <section style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
        <h2 className="h-section">Categories</h2>
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
          {CATEGORIES.map((category) => (
            <Link
              key={category}
              to={`/customer?category=${encodeURIComponent(category)}`}
              style={{
                padding: '8px 16px',
                borderRadius: 'var(--radius-pill)',
                backgroundColor: 'var(--bg-surface)',
                border: '1px solid var(--border-card)',
                color: 'var(--text-primary)',
                fontSize: 'var(--text-supporting)',
                fontWeight: 500,
              }}
            >
              {category}
            </Link>
          ))}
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

        <div className="grid-cards">
          {LIVE_STREAMS.map((stream) => (
            <Card key={stream.id} interactive style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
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
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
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

              <Button size="sm" fullWidth>
                Join Live
              </Button>
            </Card>
          ))}
        </div>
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

        <div className="grid-4">
          {TRENDING_PRODUCTS.map((product) => (
            <Card key={product.id} interactive style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
              <div
                style={{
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
              </div>

              <div style={{ flex: 1 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '4px' }}>
                  <span className="text-supporting" style={{ fontSize: 'var(--text-caption)' }}>
                    {product.sellerName}
                  </span>
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: '4px', fontSize: 'var(--text-caption)', color: 'var(--color-secondary)' }}>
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

              <Button variant="secondary" size="sm" fullWidth>
                Add to Cart
              </Button>
            </Card>
          ))}
        </div>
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
    </div>
  );
}

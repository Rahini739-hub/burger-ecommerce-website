import { useState } from 'react';
import { CheckCircle2, LogOut, Package, User } from 'lucide-react';
import { formatMoneyExact } from '../data/marketplace';
import type { PlacedOrder, UserProfile } from '../types/market';
import { LiquidMetalButton } from './LiquidMetalButton';

interface AccountViewProps {
  user: UserProfile | null;
  orders: PlacedOrder[];
  wishlistCount: number;
  onLogin: (profile: UserProfile) => void;
  onLogout: () => void;
  onUpdateProfile: (profile: UserProfile) => void;
  onExplore: () => void;
}

export function AccountView({
  user,
  orders,
  wishlistCount,
  onLogin,
  onLogout,
  onUpdateProfile,
  onExplore,
}: AccountViewProps) {
  const [authTab, setAuthTab] = useState<'login' | 'register'>('login');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<UserProfile | null>(user);

  const handleAuthSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.includes('@') || password.length < 4) {
      setError('Enter a valid email and a password of at least 4 characters (demo account).');
      return;
    }
    if (authTab === 'register' && !name.trim()) {
      setError('Please enter your full name to register.');
      return;
    }
    setError(null);
    onLogin({
      name: authTab === 'register' ? name.trim() : email.split('@')[0],
      email: email.trim(),
      phone: '+1 555-0192',
      address: '420 Sand Terrace, Apt 4B',
      city: 'Austin',
      postalCode: '78701',
      memberSince: new Date().toLocaleDateString('en-US', { month: 'short', year: 'numeric' }),
    });
  };

  if (!user) {
    return (
      <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-10 flex justify-center">
        <div className="w-full max-w-md glass-bark-deep rounded-[28px] p-7 sm:p-9">
          <p className="text-xs text-[#B65335]">Demo Member Portal</p>
          <h1 className="text-3xl text-[#f5e9d7] mt-1">
            {authTab === 'login' ? 'Welcome Back' : 'Create Account'}
          </h1>
          <p className="mt-1.5 text-xs text-[#D8C3A5]/78">
            Sign in to save addresses, track order history, and keep your wishlist synced in this browser.
          </p>

          <div className="mt-5 grid grid-cols-2 gap-1.5 p-1 rounded-xl bg-[#221712]">
            <button
              type="button"
              onClick={() => {
                setAuthTab('login');
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                authTab === 'login' ? 'bg-[#B65335] text-white' : 'text-[#D8C3A5]'
              }`}
            >
              Sign In
            </button>
            <button
              type="button"
              onClick={() => {
                setAuthTab('register');
                setError(null);
              }}
              className={`py-2 rounded-lg text-xs cursor-pointer transition-colors ${
                authTab === 'register' ? 'bg-[#B65335] text-white' : 'text-[#D8C3A5]'
              }`}
            >
              Register
            </button>
          </div>

          <form onSubmit={handleAuthSubmit} className="mt-5 space-y-3.5">
            {authTab === 'register' && (
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Full name"
                className="w-full rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-3 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
              />
            )}
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Email address"
              className="w-full rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-3 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
            />
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password (demo)"
              className="w-full rounded-xl bg-[#221712]/80 border border-[#D8C3A5]/20 px-4 py-3 text-sm text-[#f5e9d7] placeholder:text-[#D8C3A5]/45 focus:outline-none focus:border-[#B65335]"
            />
            {error && <p className="text-xs text-[#e58968]">{error}</p>}
            <LiquidMetalButton type="submit" variant="rust" size="lg" fullWidth>
              {authTab === 'login' ? 'Sign In' : 'Create Demo Account'}
            </LiquidMetalButton>
          </form>

          <button
            type="button"
            onClick={() =>
              onLogin({
                name: 'Maya Patel',
                email: 'maya.patel@example.com',
                phone: '+1 555-0148',
                address: '742 Cedar Grove Ave',
                city: 'Austin',
                postalCode: '78704',
                memberSince: 'Dec 2026',
              })
            }
            className="mt-4 w-full text-center text-xs text-[#D8C3A5] hover:text-white underline underline-offset-4 cursor-pointer"
          >
            Continue with Quick Demo Profile
          </button>
        </div>
      </section>
    );
  }

  return (
    <section className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8 py-6 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <p className="text-xs text-[#705443]">Member since {user.memberSince}</p>
          <h1 className="text-3xl sm:text-4xl text-[#2B1E17]">Hello, {user.name}</h1>
        </div>
        <button
          type="button"
          onClick={onLogout}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#705443] text-[#f5e9d7] text-xs hover:bg-[#B65335] transition-colors cursor-pointer self-start sm:self-auto"
        >
          <LogOut className="w-4 h-4" />
          Sign Out
        </button>
      </div>

      {/* Stats Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="glass-bark rounded-2xl p-5 flex items-center justify-between">
          <span className="text-sm text-[#D8C3A5]/80">Orders Placed</span>
          <span className="text-2xl text-[#f5e9d7] tabular-nums">{orders.length}</span>
        </div>
        <div className="glass-bark rounded-2xl p-5 flex items-center justify-between">
          <span className="text-sm text-[#D8C3A5]/80">Saved Wishlist</span>
          <span className="text-2xl text-[#f5e9d7] tabular-nums">{wishlistCount}</span>
        </div>
        <div className="glass-bark rounded-2xl p-5 flex items-center justify-between">
          <span className="text-sm text-[#D8C3A5]/80">Member Tier</span>
          <span className="text-lg text-[#B65335]">Rust Insider</span>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Profile Card */}
        <div className="lg:col-span-4 glass-bark rounded-2xl p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-lg text-[#f5e9d7] inline-flex items-center gap-2">
              <User className="w-4 h-4 text-[#B65335]" />
              Profile &amp; Address
            </h2>
            <button
              type="button"
              onClick={() => {
                setDraft(user);
                setEditing((e) => !e);
              }}
              className="text-xs text-[#B65335] hover:text-[#e58968] cursor-pointer"
            >
              {editing ? 'Cancel' : 'Edit'}
            </button>
          </div>

          {editing && draft ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                onUpdateProfile(draft);
                setEditing(false);
              }}
              className="space-y-3"
            >
              <input
                type="text"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                className="w-full rounded-xl bg-[#221712] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7]"
              />
              <input
                type="tel"
                value={draft.phone}
                onChange={(e) => setDraft({ ...draft, phone: e.target.value })}
                className="w-full rounded-xl bg-[#221712] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7]"
              />
              <input
                type="text"
                value={draft.address}
                onChange={(e) => setDraft({ ...draft, address: e.target.value })}
                className="w-full rounded-xl bg-[#221712] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7]"
              />
              <div className="grid grid-cols-2 gap-2">
                <input
                  type="text"
                  value={draft.city}
                  onChange={(e) => setDraft({ ...draft, city: e.target.value })}
                  className="w-full rounded-xl bg-[#221712] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7]"
                />
                <input
                  type="text"
                  value={draft.postalCode}
                  onChange={(e) => setDraft({ ...draft, postalCode: e.target.value })}
                  className="w-full rounded-xl bg-[#221712] border border-[#D8C3A5]/20 px-3 py-2 text-xs text-[#f5e9d7]"
                />
              </div>
              <LiquidMetalButton type="submit" variant="silver" size="sm" fullWidth>
                Save Changes
              </LiquidMetalButton>
            </form>
          ) : (
            <div className="space-y-2 text-xs sm:text-sm text-[#D8C3A5]/85">
              <p className="text-[#f5e9d7]">{user.email}</p>
              <p>{user.phone}</p>
              <p className="pt-2 border-t border-[#D8C3A5]/15">
                {user.address}
                <br />
                {user.city} {user.postalCode}
              </p>
            </div>
          )}
        </div>

        {/* Order History */}
        <div className="lg:col-span-8 glass-bark rounded-2xl p-6 space-y-4">
          <h2 className="text-lg text-[#f5e9d7] inline-flex items-center gap-2">
            <Package className="w-4 h-4 text-[#B65335]" />
            Order History
          </h2>

          {orders.length === 0 ? (
            <div className="py-10 text-center">
              <p className="text-sm text-[#D8C3A5]/78">You haven&apos;t placed an order yet.</p>
              <div className="mt-4">
                <LiquidMetalButton variant="silver" size="sm" onClick={onExplore}>
                  Start Shopping
                </LiquidMetalButton>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.map((order) => (
                <div
                  key={order.orderId}
                  className="rounded-2xl bg-[#221712]/65 border border-[#D8C3A5]/15 p-4 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <div className="flex items-center gap-2 text-[#f5e9d7]">
                      <CheckCircle2 className="w-4 h-4 text-[#B65335]" />
                      <span>Order #{order.orderId}</span>
                      <span className="text-[#D8C3A5]/55">· {order.placedAt}</span>
                    </div>
                    <span className="text-[#e58968]">{order.status} · ETA {order.eta}</span>
                  </div>

                  <div className="space-y-1 text-xs text-[#D8C3A5]/85">
                    {order.items.map((item) => (
                      <div key={item.cartKey} className="flex justify-between gap-3">
                        <span className="truncate">
                          {item.quantity}x {item.name} ({item.selectedVariant.label})
                        </span>
                        <span className="tabular-nums shrink-0">
                          {formatMoneyExact((item.unitBasePrice + item.selectedVariant.priceDelta) * item.quantity)}
                        </span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-[#D8C3A5]/12 flex justify-between text-sm text-[#f5e9d7]">
                    <span>Total ({order.shipping.paymentMethod.toUpperCase()})</span>
                    <span className="tabular-nums">{formatMoneyExact(order.total)}</span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

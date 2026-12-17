import { useState, type FormEvent } from 'react';
import { Shield, UserCheck } from 'lucide-react';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { Card } from '../components/ui/Card';
import { Input } from '../components/ui/Input';
import { validatePassword, validatePasswordMatch, validateRequired } from '../utils/validation';

/**
 * User Profile Page (UI/UX Design System Section 8) covering personal details,
 * password change (never exposing existing passwords), shopping info, and account preferences.
 */
export function ProfilePage() {
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [pwErrors, setPwErrors] = useState<Record<string, string | null>>({});
  const [pwSaved, setPwSaved] = useState(false);

  /** Validates current/new password fields before calling the password-update endpoint. */
  function handlePasswordSubmit(event: FormEvent) {
    event.preventDefault();
    const nextErrors = {
      currentPassword: validateRequired(currentPassword, 'Current Password'),
      newPassword: validatePassword(newPassword),
      confirmPassword: validatePasswordMatch(newPassword, confirmPassword),
    };
    setPwErrors(nextErrors);
    setPwSaved(false);

    if (Object.values(nextErrors).some(Boolean)) return;

    setPwSaved(true);
    setCurrentPassword('');
    setNewPassword('');
    setConfirmPassword('');
  }

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-6)' }}>
      {/* Profile Header (Section 8) */}
      <Card
        style={{
          background:
            'linear-gradient(135deg, rgba(139, 92, 246, 0.2), rgba(28, 23, 41, 0.96) 55%)',
          display: 'flex',
          flexWrap: 'wrap',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 'var(--space-4)',
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-4)' }}>
          <div
            style={{
              width: 68,
              height: 68,
              borderRadius: '50%',
              background: 'linear-gradient(135deg, var(--color-primary), var(--color-secondary))',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: '1.5rem',
              fontWeight: 700,
            }}
          >
            KR
          </div>
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--space-2)' }}>
              <h1 className="h-page">Kush Radadiya</h1>
              <Badge tone="success">
                <UserCheck size={12} /> Verified
              </Badge>
            </div>
            <p className="text-supporting" style={{ margin: '4px 0 0' }}>
              @kushradadiya · Account Type: Customer &amp; Creator Preview
            </p>
          </div>
        </div>
        <Button size="sm">Edit Profile</Button>
      </Card>

      <div className="grid-2">
        {/* Personal Details */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <h2 className="h-section">Personal Details</h2>
          <Input label="Full Name" defaultValue="Kush Radadiya" />
          <Input label="Username" defaultValue="@kushradadiya" />
          <Input label="Email Address" type="email" defaultValue="kushradadiya234@gmail.com" />
          <Input label="Mobile Number" type="tel" placeholder="+91 98765 43210" />
          <Input label="Location" placeholder="City, Country" />
        </Card>

        {/* Security & Privacy (never display existing passwords) */}
        <Card style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <Shield size={20} color="var(--color-primary)" />
            <h2 className="h-section">Security &amp; Privacy</h2>
          </div>

          <form
            onSubmit={handlePasswordSubmit}
            style={{ display: 'flex', flexDirection: 'column', gap: 'var(--space-4)' }}
            noValidate
          >
            <Input
              label="Current Password"
              type="password"
              placeholder="Enter current password"
              value={currentPassword}
              onChange={(e) => setCurrentPassword(e.target.value)}
              error={pwErrors.currentPassword}
              autoComplete="current-password"
            />
            <Input
              label="New Password"
              type="password"
              placeholder="Minimum 8 characters"
              value={newPassword}
              onChange={(e) => setNewPassword(e.target.value)}
              error={pwErrors.newPassword}
              autoComplete="new-password"
            />
            <Input
              label="Confirm New Password"
              type="password"
              placeholder="Re-enter new password"
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              error={pwErrors.confirmPassword}
              autoComplete="new-password"
            />

            {pwSaved && (
              <span style={{ color: 'var(--color-success)', fontSize: 'var(--text-supporting)' }}>
                Password change request validated (ready for backend endpoint).
              </span>
            )}

            <Button type="submit" variant="secondary" size="sm">
              Change Password
            </Button>
          </form>
        </Card>
      </div>

      {/* Shopping, Creator & Preferences */}
      <div className="grid-2">
        <Card>
          <h2 className="h-section" style={{ marginBottom: 'var(--space-2)' }}>
            Shopping Information
          </h2>
          <p className="text-supporting" style={{ margin: 0 }}>
            My Orders · Wishlist · Saved Addresses · Payment Methods (via approved commerce hand-off)
          </p>
        </Card>

        <Card>
          <h2 className="h-section" style={{ marginBottom: 'var(--space-2)' }}>
            Account Actions &amp; Preferences
          </h2>
          <p className="text-supporting" style={{ margin: '0 0 var(--space-4)' }}>
            Notification Settings · Language · Privacy Settings · Theme: Premium Violet Commerce
          </p>
          <div style={{ display: 'flex', flexWrap: 'wrap', gap: 'var(--space-2)' }}>
            <Button size="sm">Save Changes</Button>
            <Button variant="secondary" size="sm">
              Logout
            </Button>
          </div>
        </Card>
      </div>
    </div>
  );
}

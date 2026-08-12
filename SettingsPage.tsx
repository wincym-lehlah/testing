import {
  GearSix,
  Scroll,
  BuildingOffice,
  ShieldCheck,
  LinkSimple,
  Lock,
  Files,
} from '@phosphor-icons/react';
import NavRail from '../components/NavRail';
import PageHeader from '../components/PageHeader';
import ProfileSummaryCard from '../components/ProfileSummaryCard';
import SettingsListItem from '../components/SettingsListItem';
import Badge from '../components/Badge';

/**
 * Settings screen.
 * Figma reference: https://www.figma.com/design/Et2Xt3lqFSU6SmLo4YDCmk/Luna-Design?node-id=31528-191134
 */
export default function SettingsPage() {
  return (
    <div style={{ display: 'flex', width: '100%', minHeight: '100vh' }}>
      <NavRail />

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column' }}>
        <PageHeader icon={GearSix} title="Settings" />

        <main
          style={{
            display: 'flex',
            flexDirection: 'column',
            gap: 'var(--spacing-20)',
            padding: 'var(--padding-32) var(--padding-40)',
            width: '100%',
          }}
        >
          <ProfileSummaryCard
            name="Divya Rao"
            email="divyarao@gmail.com"
            initials="DR"
            fields={[
              { label: 'Contact', value: '+91 999999999' },
              { label: 'Organization', value: 'Foxtale' },
              { label: 'Industry Type', value: 'Beauty & Skincare' },
              { label: 'Role', value: 'Product Manager' },
            ]}
          />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-12)', width: '100%' }}>
            <SettingsListItem
              icon={Scroll}
              title="Credit Transaction History"
              description="Track credit usage and team activity for your company"
              trailing={
                <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
                  <Badge>1,240 credits available</Badge>
                  <span
                    style={{
                      fontStyle: 'italic',
                      fontWeight: 500,
                      fontSize: 'var(--typescale-body-small-size)',
                      lineHeight: 'var(--typescale-body-small-line-height)',
                      letterSpacing: 'var(--typescale-body-small-letter-spacing)',
                      color: 'var(--typography-color-grey-mid)',
                      whiteSpace: 'nowrap',
                    }}
                  >
                    Contact Admin to buy more credits
                  </span>
                </div>
              }
            />

            <SettingsListItem
              icon={BuildingOffice}
              title="Company Profile"
              description="Edit brand details and business information."
            />

            <SettingsListItem
              icon={ShieldCheck}
              title="Roles and Permissions"
              description="Assign roles and manage team access."
            />

            <SettingsListItem
              icon={LinkSimple}
              title="Affiliate Integration"
              description="Set up and manage affiliate tracking."
            />

            <SettingsListItem
              icon={Lock}
              title="Privacy Policy"
              description="Manage how user and creator data is collected used, and protected"
            />

            <SettingsListItem
              icon={Files}
              title="Terms and Condition"
              description="Review and manage the terms governing platform usage"
            />
          </div>
        </main>
      </div>
    </div>
  );
}

import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
  Phone,
  Mail,
  User,
  Bell,
  Shield,
  Palette,
  Link,
  Moon,
  Sun,
  Monitor,
  Layers,
  RotateCcw,
  Download,
  Upload,
  Save,
  Settings as SettingsIcon,
  Sliders,
} from 'lucide-react'
import { Button } from '@/components/ui/Button'
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from '@/components/ui/Card'
import { Badge } from '@/components/ui/Badge'
import { Avatar } from '@/components/ui/Avatar'
import { Input } from '@/components/ui/Input'
import { Label } from '@/components/ui/Label'
import { Toggle } from '@/components/ui/Toggle'
import { useSettings } from '@/hooks/useSettings'
import { useTheme } from '@/hooks/useTheme'
import { AccountActions, Integrations } from '@/components/AccountActions'
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/components/ui/Tabs'
import { Textarea } from '@/components/ui/Textarea'
import { Separator } from '@/components/ui/Separator'
import { useToast } from '@/components/ui/Toast'

export function IntervieweeSettingsPage() {
  const { success, warning, danger } = useToast()
  const [activeTab, setActiveTab] = useState<'profile' | 'notifications' | 'preferences' | 'security' | 'appearance' | 'integrations' | 'advanced'>('profile')

  const { user, field, saveProfile, saving, selection, toggle } = useSettings()
  const { mode, setTheme, density: currentDensity, setDensity } = useTheme()
  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'preferences', label: 'Preferences', icon: Sliders },
    { id: 'security', label: 'Security', icon: Shield },
    { id: 'appearance', label: 'Appearance', icon: Palette },
    { id: 'integrations', label: 'Integrations', icon: Link },
    { id: 'advanced', label: 'Advanced', icon: SettingsIcon },
  ]

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
        <div>
          <h1 className="text-2xl font-bold text-surface-900 dark:text-surface-50">Settings</h1>
          <p className="text-surface-600 dark:text-surface-400 mt-1">Manage your candidate account and interview preferences</p>
        </div>
      </div>

      <Tabs value={activeTab} onValueChange={(val) => setActiveTab(val as typeof activeTab)} variant="pills" className="w-full">
        <TabsList className="flex flex-wrap items-center gap-1.5 p-1 bg-surface-100 dark:bg-surface-900/60 rounded-xl border border-surface-200 dark:border-white/[0.07] mb-6">
          {tabs.map(tab => (
            <TabsTrigger key={tab.id} value={tab.id} className="flex items-center justify-center gap-2 py-2 px-3 text-sm">
              <tab.icon className="h-4 w-4" aria-hidden="true" />
              <span>{tab.label}</span>
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value="profile" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Profile Information</CardTitle>
              <CardDescription>Manage your personal information visible to interviewers and hiring teams</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-center gap-6">
                <Avatar name={user?.name || ''} size="xl" />
                <div className="min-w-0"><p className="font-semibold truncate">{user?.name}</p><p className="truncate">{user?.email}</p></div>
              </div>
              <Separator />
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <Label htmlFor="firstName">First Name</Label>
                  <Input id="firstName" {...field("firstName")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="lastName">Last Name</Label>
                  <Input id="lastName" {...field("lastName")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" {...field("email")} readOnly />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" {...field("phone")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="currentRole">Current Role</Label>
                  <Input id="currentRole" {...field("currentRole")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="company">Current Company</Label>
                  <Input id="company" {...field("company")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="location">Location</Label>
                  <Input id="location" {...field("location")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="timezone">Timezone</Label>
                <select className="input w-full" id="timezone" {...field("timezone")}>
                  <option value="">Select timezone</option>
                      <option value="utc-8">Pacific Time (UTC-8)</option>
                      <option value="utc-7">Mountain Time (UTC-7)</option>
                      <option value="utc-6">Central Time (UTC-6)</option>
                      <option value="utc-5">Eastern Time (UTC-5)</option>
                      <option value="utc-0">UTC</option>
                      <option value="utc+1">Central European Time (UTC+1)</option>
                      <option value="utc+9">Japan Standard Time (UTC+9)</option>
                    <option value="Asia/Kolkata">India Standard Time (UTC+5:30)</option>
                </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="language">Preferred Language</Label>
                <select className="input w-full" id="language" {...field("language")}>
                  <option value="">Select language</option>
                      <option value="en">English</option>
                      <option value="es">Spanish</option>
                      <option value="fr">French</option>
                      <option value="de">German</option>
                      <option value="ja">Japanese</option>
                      <option value="zh">Chinese</option>
                    <option value="hi">Hindi</option>
                </select>
                </div>
              </div>
              <div className="space-y-2">
                <Label htmlFor="bio">Professional Summary</Label>
                <Textarea id="bio" rows={4} placeholder="Brief summary of your background, skills, and career goals..." {...field("bio")} />
              </div>
              <div className="space-y-2">
                <Label htmlFor="skills">Key Skills (comma-separated)</Label>
                <Input id="skills" {...field("skills")} />
              </div>
              <div className="flex justify-end pt-4 border-t border-surface-200 dark:border-surface-800">
                <Button variant="primary" className="gap-2" onClick={saveProfile} loading={saving}>
                  <Save className="h-4 w-4" />
                  Save Changes
                </Button>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="notifications" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Email Notifications</CardTitle>
              <CardDescription>Choose which events trigger email notifications</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'interview_scheduled', label: 'Interview Scheduled', desc: 'When a new interview is scheduled for you' },
                { id: 'interview_reminder', label: 'Interview Reminders', desc: '24 hours and 1 hour before scheduled interviews' },
                { id: 'interview_starting', label: 'Interview Starting Soon', desc: '15 minutes before interview start time' },
                { id: 'interview_rescheduled', label: 'Interview Rescheduled', desc: 'When an interview time changes' },
                { id: 'interview_cancelled', label: 'Interview Cancelled', desc: 'When an interview is cancelled' },
                { id: 'system_check_reminder', label: 'System Check Reminder', desc: 'Reminder to complete pre-interview system check' },
                { id: 'report_ready', label: 'Report Available', desc: 'When your interview report is ready' },
                { id: 'weekly_digest', label: 'Weekly Digest', desc: 'Summary of upcoming interviews and status' },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, !['weekly_digest'].includes(item.id))} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>In-App Notifications</CardTitle>
              <CardDescription>Real-time notifications within the application</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'interview_updates', label: 'Interview Updates', desc: 'Scheduling changes, reminders, and status updates' },
                { id: 'chat_messages', label: 'Chat Messages', desc: 'Messages from interviewers or system' },
                { id: 'system_alerts', label: 'System Alerts', desc: 'Technical issues, maintenance, announcements' },
                { id: 'preparation_tips', label: 'Preparation Tips', desc: 'Helpful reminders for interview preparation' },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, true)} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Notification Sounds</CardTitle>
              <CardDescription>Audio cues for different notification types</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'interview_sound', label: 'Interview Reminder Sound', desc: 'Play sound for upcoming interview alerts', defaultOn: true },
                { id: 'chat_sound', label: 'Chat Message Sound', desc: 'Play sound for new chat messages', defaultOn: true },
                { id: 'alert_sound', label: 'System Alert Sound', desc: 'Play sound for important system notifications', defaultOn: true },
                { id: 'complete_sound', label: 'Interview Complete Sound', desc: 'Play sound when interview ends', defaultOn: false },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, item.defaultOn)} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="preferences" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Interview Preferences</CardTitle>
              <CardDescription>Default settings for your interview experience</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="duration">Preferred Interview Duration</Label>
                <select className="input w-full" id="duration" {...selection("duration")}>
                  <option value="">Select duration</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Preferred Interview Types</Label>
                <select className="input w-full" id="type" {...selection("type")}>
                  <option value="">Select types</option>
                    <option value="technical">Technical Screen</option>
                    <option value="behavioral">Behavioral</option>
                    <option value="system_design">System Design</option>
                    <option value="coding">Live Coding</option>
                    <option value="final">Final Interview</option>
                </select>
              </div>
              <Separator />
              <div className="space-y-4">
                {[
                  { id: 'auto_join_waiting', label: 'Auto-Join Waiting Room', desc: 'Automatically enter waiting room 5 minutes before interview', defaultOn: true },
                  { id: 'enable_camera_default', label: 'Camera On by Default', desc: 'Start with camera enabled when joining', defaultOn: true },
                  { id: 'enable_mic_default', label: 'Microphone On by Default', desc: 'Start with microphone enabled when joining', defaultOn: true },
                  { id: 'show_timer', label: 'Show Interview Timer', desc: 'Display countdown timer during interview', defaultOn: true },
                  { id: 'show_integrity_score', label: 'Show My Integrity Score', desc: 'Display real-time integrity metrics (if enabled by interviewer)', defaultOn: false },
                  { id: 'blur_background', label: 'Blur Background', desc: 'Automatically blur video background', defaultOn: true },
                  { id: 'noise_cancellation', label: 'Noise Cancellation', desc: 'Enable audio noise suppression', defaultOn: true },
                  { id: 'recording_consent', label: 'Recording Consent Prompt', desc: 'Always ask for consent before recording', defaultOn: true },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                    <div className="flex-1">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                    </div>
                    <Toggle {...toggle(item, item.defaultOn)} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Display Preferences</CardTitle>
              <CardDescription>How interview information is displayed to you</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nameFormat">Interviewer Name Display</Label>
                <select className="input w-full" id="nameFormat" {...selection("nameFormat")}>
                  <option value="">Select format</option>
                    <option value="full">Full Name</option>
                    <option value="first">First Name Only</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="timeFormat">Time Format</Label>
                <select className="input w-full" id="timeFormat" {...selection("timeFormat")}>
                  <option value="">Select format</option>
                    <option value="12h">12 Hour (e.g., 2:30 PM)</option>
                    <option value="24h">24 Hour (e.g., 14:30)</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="dateFormat">Date Format</Label>
                <select className="input w-full" id="dateFormat" {...selection("dateFormat")}>
                  <option value="">Select format</option>
                    <option value="us">MM/DD/YYYY</option>
                    <option value="eu">DD/MM/YYYY</option>
                    <option value="iso">YYYY-MM-DD</option>
                    <option value="long">Month D, YYYY</option>
                </select>
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="security" className="space-y-6 animate-fade-in">
          <AccountActions />
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Session Management</CardTitle>
              <CardDescription>Control active sessions and login behavior</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="timeout">Session Timeout</Label>
                <select className="input w-full" id="timeout" {...selection("timeout")}>
                  <option value="">Select timeout</option>
                    <option value="30">30 minutes</option>
                    <option value="60">1 hour</option>
                    <option value="120">2 hours</option>
                    <option value="240">4 hours</option>
                    <option value="480">8 hours</option>
                    <option value="never">Never (Stay logged in)</option>
                </select>
              </div>
              <div className="space-y-4">
                {[
                  { id: 'login_alerts', label: 'Login Alerts', desc: 'Notify me of new logins from unrecognized devices', defaultOn: true },
                  { id: 'concurrent_sessions', label: 'Limit Concurrent Sessions', desc: 'Allow only 2 simultaneous sessions', defaultOn: true },
                  { id: 'password_expiry', label: 'Password Expiry', desc: 'Require password change every 90 days', defaultOn: false },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                    <div className="flex-1">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                    </div>
                    <Toggle {...toggle(item, item.defaultOn)} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Privacy & Data</CardTitle>
              <CardDescription>Control your data and privacy settings</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-4">
                {[
                  { id: 'data_retention', label: 'Data Retention', desc: 'Automatically delete interview data after 1 year', defaultOn: false },
                  { id: 'analytics_opt_out', label: 'Opt Out of Analytics', desc: 'Do not include my data in platform analytics', defaultOn: false },
                  { id: 'marketing_emails', label: 'Marketing Emails', desc: 'Receive product updates and tips via email', defaultOn: false },
                ].map(item => (
                  <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                    <div className="flex-1">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                    </div>
                    <Toggle {...toggle(item, item.defaultOn)} />
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>

        </TabsContent>

        <TabsContent value="appearance" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>Choose your preferred color scheme</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'light', label: 'Light', icon: Sun, desc: 'Always use light mode' },
                  { id: 'dark', label: 'Dark', icon: Moon, desc: 'Always use dark mode' },
                  { id: 'system', label: 'System', icon: Monitor, desc: 'Match your OS setting' },
                ].map(theme => (
                  <button
                    key={theme.id}
                    className={cn('relative p-6 rounded-xl border-2 transition-all text-left', theme.id === mode ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-surface-200 dark:border-surface-700 hover:border-brand-300 dark:hover:border-brand-700')}
                    aria-pressed={mode === theme.id} onClick={() => setTheme(theme.id as typeof mode)}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn('p-3 rounded-lg', theme.id === mode ? 'bg-brand-100 dark:bg-brand-900/30' : 'bg-surface-100 dark:bg-surface-800')}>
                        <theme.icon className="h-6 w-6 text-surface-600 dark:text-surface-400" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="font-medium text-surface-900 dark:text-surface-50">{theme.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">{theme.desc}</p>
                    {theme.id === mode && (
                      <div className="absolute top-2 right-2 bg-brand-500 text-white text-xs px-2 py-0.5 rounded-full">Active</div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Interface Density</CardTitle>
              <CardDescription>Adjust spacing and sizing for your workflow</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { id: 'compact', label: 'Compact', icon: Layers, desc: 'More content, smaller spacing' },
                  { id: 'comfortable', label: 'Comfortable', icon: Layers, desc: 'Balanced spacing (default)' },
                  { id: 'spacious', label: 'Spacious', icon: Layers, desc: 'More breathing room' },
                ].map(density => (
                  <button
                    key={density.id}
                    className={cn('relative p-6 rounded-xl border-2 transition-all text-left', density.id === currentDensity ? 'border-brand-500 bg-brand-50 dark:bg-brand-900/20' : 'border-surface-200 dark:border-surface-700 hover:border-brand-300 dark:hover:border-brand-700')}
                    aria-pressed={currentDensity === density.id} onClick={() => setDensity(density.id)}
                  >
                    <div className="flex items-center gap-3 mb-3">
                      <div className={cn('p-3 rounded-lg', density.id === currentDensity ? 'bg-brand-100 dark:bg-brand-900/30' : 'bg-surface-100 dark:bg-surface-800')}>
                        <density.icon className="h-6 w-6 text-surface-600 dark:text-surface-400" aria-hidden="true" />
                      </div>
                    </div>
                    <p className="font-medium text-surface-900 dark:text-surface-50">{density.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400 mt-1">{density.desc}</p>
                    {density.id === currentDensity && (
                      <div className="absolute top-2 right-2 bg-brand-500 text-white text-xs px-2 py-0.5 rounded-full">Active</div>
                    )}
                  </button>
                ))}
              </div>
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Accessibility</CardTitle>
              <CardDescription>Enhance usability for your needs</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'reduced_motion', label: 'Reduced Motion', desc: 'Minimize animations and transitions', defaultOn: false },
                { id: 'high_contrast', label: 'High Contrast', desc: 'Increase color contrast for readability', defaultOn: false },
                { id: 'focus_indicators', label: 'Enhanced Focus Indicators', desc: 'More visible focus outlines for keyboard navigation', defaultOn: true },
                { id: 'larger_text', label: 'Larger Text', desc: 'Increase base font size by 125%', defaultOn: false },
                { id: 'screen_reader', label: 'Screen Reader Optimizations', desc: 'Additional ARIA labels and descriptions', defaultOn: false },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, item.defaultOn)} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="integrations" className="space-y-6 animate-fade-in">
          <Integrations />
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Communication Preferences</CardTitle>
              <CardDescription>How you prefer to be contacted</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'email', label: 'Email', icon: Mail, enabled: true, desc: 'Primary contact method' },
                { id: 'sms', label: 'SMS', icon: Phone, enabled: false, desc: 'For urgent interview updates' },
                { id: 'push', label: 'Push Notifications', icon: Bell, enabled: true, desc: 'Real-time app notifications' },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex items-center gap-4">
                    <div className={cn('p-3 rounded-lg', item.enabled ? 'bg-brand-100 dark:bg-brand-900/30' : 'bg-surface-100 dark:bg-surface-700')}>
                      <item.icon className={cn('h-6 w-6', item.enabled ? 'text-brand-600' : 'text-surface-500')} aria-hidden="true" />
                    </div>
                    <div>
                      <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                      <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                    </div>
                  </div>
                  <Toggle {...toggle(item, item.enabled)} />
                </div>
              ))}
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Interview Features</CardTitle>
              <CardDescription>Enable or disable interview experience features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'practice_mode', label: 'Practice Mode', desc: 'Access practice interviews and mock sessions', defaultOn: true, beta: false },
                { id: 'ai_feedback', label: 'AI Feedback', desc: 'Receive AI-generated feedback after interviews', defaultOn: true, beta: true },
                { id: 'interview_recording', label: 'Interview Recording', desc: 'Allow recording of your interviews (with consent)', defaultOn: true, beta: false },
                { id: 'transcript_access', label: 'Transcript Access', desc: 'View interview transcripts after completion', defaultOn: true, beta: false },
                { id: 'performance_insights', label: 'Performance Insights', desc: 'See your interview performance trends over time', defaultOn: true, beta: true },
                { id: 'peer_comparison', label: 'Anonymous Peer Comparison', desc: 'Compare your performance anonymously with peers', defaultOn: false, beta: true },
              ].map(feature => (
                <div key={feature.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{feature.label}</p>
                      {feature.beta && <Badge variant="neutral" size="sm">Beta</Badge>}
                    </div>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{feature.desc}</p>
                  </div>
                  <Toggle {...toggle(feature, feature.defaultOn)} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Developer Settings</CardTitle>
              <CardDescription>Settings for development and testing</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'debug_mode', label: 'Debug Mode', desc: 'Show debug information and console logs', defaultOn: false },
                { id: 'api_mock_mode', label: 'API Mock Mode', desc: 'Use mock data instead of real API calls', defaultOn: true },
                { id: 'show_performance', label: 'Show Performance Metrics', desc: 'Display render times and memory usage', defaultOn: false },
                { id: 'verbose_logging', label: 'Verbose Logging', desc: 'Detailed logs for troubleshooting', defaultOn: false },
                { id: 'experimental_ui', label: 'Experimental UI', desc: 'Enable preview features and new components', defaultOn: false },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, item.defaultOn)} />
                </div>
              ))}
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Data Management</CardTitle>
              <CardDescription>Export or reset your candidate data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">Export Interview Data</p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Download all your interview reports, feedback, and settings</p>
                </div>
                <Button variant="neutral" className="gap-2" onClick={() => success('Export Started', 'Your data export will be ready shortly')}>
                  <Download className="h-4 w-4" />
                  Export Data
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">Import Settings</p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Restore settings from a previous export</p>
                </div>
                <Button variant="neutral" className="gap-2" onClick={() => warning('Import', 'Select a settings file to import')}>
                  <Upload className="h-4 w-4" />
                  Import
                </Button>
              </div>
              <div className="flex items-center justify-between p-4 bg-danger-50 dark:bg-danger-900/20 rounded-lg border border-danger-200 dark:border-danger-900/30">
                <div>
                  <p className="font-medium text-danger-700 dark:text-danger-300">Reset All Settings</p>
                  <p className="text-sm text-danger-600 dark:text-danger-400">Restore all settings to default values</p>
                </div>
                <Button variant="danger" size="sm" onClick={() => danger('Reset', 'All settings have been reset to defaults')}>
                  <RotateCcw className="h-3 w-3" />
                  Reset
                </Button>
              </div>
            </CardContent>
          </Card>

          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>About</CardTitle>
              <CardDescription>Application information and version</CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center justify-between py-2 border-b border-surface-200 dark:border-surface-700">
                <span className="text-surface-600 dark:text-surface-400">Version</span>
                <span className="font-mono text-surface-900 dark:text-surface-50">2.1.0</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-surface-200 dark:border-surface-700">
                <span className="text-surface-600 dark:text-surface-400">Build</span>
                <span className="font-mono text-surface-900 dark:text-surface-50">2024.03.15.1423</span>
              </div>
              <div className="flex items-center justify-between py-2 border-b border-surface-200 dark:border-surface-700">
                <span className="text-surface-600 dark:text-surface-400">Environment</span>
                <span className="font-mono text-surface-900 dark:text-surface-50">Production</span>
              </div>
              <div className="flex items-center justify-between py-2">
                <span className="text-surface-600 dark:text-surface-400">API Endpoint</span>
                <span className="font-mono text-surface-900 dark:text-surface-50 text-xs">https://api.interview-monitor.com/v2</span>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
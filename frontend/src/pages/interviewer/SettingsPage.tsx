import { useState } from 'react'
import { cn } from '@/lib/utils'
import {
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

export function InterviewerSettingsPage() {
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
          <p className="text-surface-600 dark:text-surface-400 mt-1">Manage your interviewer account and preferences</p>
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
              <CardDescription>Manage your personal information visible to candidates and team members</CardDescription>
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
                  <Label htmlFor="title">Professional Title</Label>
                  <Input id="title" {...field("title")} />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="department">Department</Label>
                <select className="input w-full" id="department" {...field("department")}>
                  <option value="">Select department</option>
                      <option value="engineering">Engineering</option>
                      <option value="product">Product</option>
                      <option value="design">Design</option>
                      <option value="data">Data Science</option>
                      <option value="security">Security</option>
                      <option value="devops">DevOps</option>
                </select>
                </div>
                <div className="space-y-2">
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" type="tel" {...field("phone")} />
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
                <Label htmlFor="bio">Professional Bio</Label>
                <Textarea id="bio" rows={4} placeholder="Tell candidates about your background and interview style..." {...field("bio")} />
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
                { id: 'interview_scheduled', label: 'Interview Scheduled', desc: 'When a new interview is added to your calendar' },
                { id: 'interview_reminder', label: 'Interview Reminders', desc: '15 minutes before scheduled interviews' },
                { id: 'interview_starting', label: 'Interview Starting Soon', desc: '5 minutes before interview start time' },
                { id: 'candidate_joined', label: 'Candidate Joined', desc: 'When candidate enters the waiting room' },
                { id: 'integrity_alert', label: 'Integrity Alerts', desc: 'Real-time alerts during live interviews' },
                { id: 'interview_completed', label: 'Interview Completed', desc: 'When an interview session ends' },
                { id: 'report_ready', label: 'Report Available', desc: 'When integrity report is generated' },
                { id: 'daily_digest', label: 'Daily Digest', desc: 'Summary of interviews and alerts each morning' },
                { id: 'weekly_summary', label: 'Weekly Summary', desc: 'Weekly interview metrics and trends' },
              ].map(item => (
                <div key={item.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <p className="font-medium text-surface-900 dark:text-surface-50">{item.label}</p>
                    <p className="text-sm text-surface-500 dark:text-surface-400">{item.desc}</p>
                  </div>
                  <Toggle {...toggle(item, !['daily_digest', 'weekly_summary'].includes(item.id))} />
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
                { id: 'live_alerts', label: 'Live Integrity Alerts', desc: 'Immediate alerts during active interviews' },
                { id: 'chat_messages', label: 'Chat Messages', desc: 'Messages from candidates or system' },
                { id: 'system_updates', label: 'System Updates', desc: 'Maintenance, new features, announcements' },
                { id: 'team_mentions', label: 'Team Mentions', desc: 'When colleagues tag you in notes' },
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
                { id: 'alert_sound', label: 'Integrity Alert Sound', desc: 'Play sound for high/critical alerts', defaultOn: true },
                { id: 'join_sound', label: 'Candidate Join Sound', desc: 'Play sound when candidate joins', defaultOn: true },
                { id: 'chat_sound', label: 'Chat Message Sound', desc: 'Play sound for new chat messages', defaultOn: false },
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
              <CardDescription>Default settings for your interview sessions</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="space-y-2">
                <Label htmlFor="duration">Default Interview Duration</Label>
                <select className="input w-full" id="duration" {...selection("duration")}>
                  <option value="">Select duration</option>
                    <option value="30">30 minutes</option>
                    <option value="45">45 minutes</option>
                    <option value="60">60 minutes</option>
                    <option value="90">90 minutes</option>
                    <option value="120">120 minutes</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="type">Default Interview Type</Label>
                <select className="input w-full" id="type" {...selection("type")}>
                  <option value="">Select type</option>
                    <option value="phone">Phone Screen</option>
                    <option value="technical">Technical Screen</option>
                    <option value="final">Final Interview</option>
                    <option value="behavioral">Behavioral</option>
                    <option value="system_design">System Design</option>
                    <option value="coding">Live Coding</option>
                </select>
              </div>
              <div className="space-y-2">
                <Label htmlFor="monitoring">Auto-Enable Monitoring</Label>
                <select className="input w-full" id="monitoring" {...selection("monitoring")}>
                  <option value="">Select monitoring level</option>
                    <option value="full">Full Monitoring (All Signals)</option>
                    <option value="standard">Standard (Face + Gaze + Audio)</option>
                    <option value="minimal">Minimal (Face Only)</option>
                    <option value="none">No Monitoring</option>
                </select>
              </div>
              <Separator />
              <div className="space-y-4">
                {[
                  { id: 'auto_record', label: 'Auto-Record Interviews', desc: 'Automatically start recording when interview begins', defaultOn: true },
                  { id: 'auto_transcribe', label: 'Auto-Generate Transcripts', desc: 'Create transcripts after each interview', defaultOn: true },
                  { id: 'show_integrity_live', label: 'Show Live Integrity Score', desc: 'Display real-time integrity metrics during interview', defaultOn: true },
                  { id: 'alert_on_critical', label: 'Alert on Critical Issues Only', desc: 'Only notify for high/critical severity alerts', defaultOn: false },
                  { id: 'require_acknowledgment', label: 'Require Alert Acknowledgment', desc: 'Must acknowledge alerts before interview ends', defaultOn: true },
                  { id: 'allow_candidate_questions', label: 'Allow Candidate Questions', desc: 'Enable chat for candidate questions during interview', defaultOn: true },
                  { id: 'show_timer', label: 'Show Interview Timer', desc: 'Display countdown timer during interview', defaultOn: true },
                  { id: 'auto_save_notes', label: 'Auto-Save Interview Notes', desc: 'Automatically save notes as you type', defaultOn: true },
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
              <CardDescription>How interview information is displayed</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="nameFormat">Candidate Name Display</Label>
                <select className="input w-full" id="nameFormat" {...selection("nameFormat")}>
                  <option value="">Select format</option>
                    <option value="full">Full Name</option>
                    <option value="first">First Name Only</option>
                    <option value="initials">Initials Only (Privacy)</option>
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
                  { id: 'concurrent_sessions', label: 'Limit Concurrent Sessions', desc: 'Allow only 3 simultaneous sessions', defaultOn: true },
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
        </TabsContent>

        <TabsContent value="advanced" className="space-y-6 animate-fade-in">
          <Card className="border-surface-200 dark:border-surface-800">
            <CardHeader>
              <CardTitle>Feature Flags</CardTitle>
              <CardDescription>Enable or disable experimental features</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                { id: 'ai_assistant', label: 'AI Interview Assistant', desc: 'Real-time AI suggestions during interviews', defaultOn: true, beta: true },
                { id: 'auto_scoring', label: 'Auto Scoring', desc: 'Automatic candidate scoring based on responses', defaultOn: false, beta: true },
                { id: 'sentiment_analysis', label: 'Sentiment Analysis', desc: 'Analyze candidate sentiment during interview', defaultOn: false, beta: true },
                { id: 'behavioral_markers', label: 'Behavioral Markers', desc: 'Detect behavioral patterns and anomalies', defaultOn: true, beta: false },
                { id: 'collaborative_notes', label: 'Collaborative Notes', desc: 'Real-time note sharing with panel members', defaultOn: true, beta: false },
                { id: 'candidate_comparison', label: 'Candidate Comparison', desc: 'Side-by-side candidate comparison view', defaultOn: false, beta: true },
              ].map(feature => (
                <div key={feature.id} className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <p className="font-medium text-surface-900 dark:text-surface-50">{feature.label}</p>
                      {feature.beta && <Badge variant="info" size="sm">Beta</Badge>}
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
              <CardDescription>Export or reset your interviewer data</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="flex items-center justify-between p-4 bg-surface-50 dark:bg-surface-800/50 rounded-lg border border-surface-200 dark:border-surface-700">
                <div>
                  <p className="font-medium text-surface-900 dark:text-surface-50">Export Interview Data</p>
                  <p className="text-sm text-surface-500 dark:text-surface-400">Download all your interview reports, notes, and settings</p>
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
# NOVE Design Guidelines

## Design Approach
**Reference-Based: Apple Human Interface Guidelines (iOS/iPadOS)**

NOVE follows iOS design language to create a familiar, intuitive experience for college students. Drawing from Apple's HIG principles: clarity, deference, and depth through subtle layering and motion.

## Typography

**Primary Font:** SF Pro Display (via CDN fallback to system fonts)
- **Large Titles:** 34px, bold - Screen headers (Dashboard, Groups)
- **Titles:** 28px, semibold - Section headers, group names
- **Headlines:** 17px, semibold - Card titles, subject names
- **Body:** 17px, regular - Main content, descriptions
- **Subheadline:** 15px, regular - Secondary info, timestamps
- **Caption:** 12px, regular - Metadata, badges

**Hierarchy:** Use weight variations (regular, semibold, bold) rather than size changes. Limit line length to 60-70 characters for readability.

## Layout System

**Spacing Units:** Tailwind units of 2, 4, 6, 8, 12, 16
- **Card padding:** p-4 to p-6
- **Section spacing:** py-8 to py-12
- **Element gaps:** gap-4 to gap-6
- **Screen margins:** px-4 (mobile), px-6 (tablet), px-8 (desktop)

**Container Strategy:**
- Max width: max-w-7xl with mx-auto centering
- Card-based layout with consistent 12-16px rounded corners
- Generous whitespace between sections (space-y-8)

## Component Library

### Navigation
**Top Nav Bar (iOS-style):**
- Fixed position with backdrop blur effect
- Height: h-14 to h-16
- Contains: NOVE logo (left), profile avatar (right)
- Subtle bottom border separator
- Safe area padding for mobile notches

**Bottom Tab Bar (Mobile):**
- Fixed bottom navigation with 5 icons
- Home, Groups, Deadlines, Resources, Profile
- Active state: filled icons, inactive: outline icons
- Height: h-16 with pb-safe for iPhone home indicator

### Cards & Containers
**Group Cards:**
- Rounded-2xl cards with subtle shadow
- Padding: p-6
- Stack layout: Group name (headline) → member count + deadline preview (subheadline) → action button
- Tap target: minimum 44x44px

**Subject Cards:**
- Compact design with icon (left), subject name (headline), arrow indicator (right)
- Height: h-20
- Horizontal padding: px-4

**Deadline Cards:**
- Two-line layout: Title + countdown badge (top), date + subject tag (bottom)
- Countdown badges: pill-shaped with semibold text
- Priority indicators via badge positioning

### Forms & Input
**iOS-Style Text Fields:**
- Rounded-lg with minimal border
- Height: h-12 to h-14
- Padding: px-4
- Focus state: subtle scale effect (scale-[1.02])
- Labels: small, above input (caption style)

**Buttons:**
- Primary: Rounded-xl, h-12, px-6, semibold text
- Secondary: Same dimensions, outline style
- Minimum touch target: 44x44px
- Active state: scale-95 transform

### Chat Interface (NOVERS AI)
**Chat Bubble Design:**
- User messages: aligned right, rounded-2xl with sharp corner (bottom-right)
- AI responses: aligned left, rounded-2xl with sharp corner (bottom-left)
- Max width: 75% of container
- Padding: px-4 py-3
- Space between messages: gap-2 to gap-3

**Input Bar:**
- Fixed bottom position with backdrop blur
- Rounded-full text input with send button embedded (right side)
- Height: h-12
- Quick action pills above input (Generate Plan, Explain Topic, etc.)

**Quick Action Buttons:**
- Pill-shaped chips: rounded-full, px-4, py-2
- Horizontal scroll for overflow
- Gap: gap-2

### Dashboard Components
**"Chat with NOVERS" CTA:**
- Prominent card placement at top of home feed
- Gradient background treatment (no specific colors)
- Height: h-32 to h-40
- Contains: NOVERS icon/avatar, headline "Chat with NOVERS", subtext, tap indicator
- Rounded-2xl with shadow

**Notification Badges:**
- Small circular badges (16x16px) with numbers
- Positioned top-right of group cards and tab icons

### Lists & Tables
**Member Lists:**
- Avatar (left) + Name (headline) + Role badge (right)
- Height: h-16 per row
- Dividers between items (hairline thickness)

**Calendar/Deadline View:**
- List view default, optional calendar toggle
- Section headers: dates as sticky headers (Today, Tomorrow, This Week)
- Card-based deadline items with left border accent

### Modals & Sheets
**Bottom Sheets (iOS-style):**
- Slide up from bottom with drag handle indicator
- Rounded top corners (rounded-t-3xl)
- Backdrop with reduced opacity
- Height: auto-adjusts to content, max 80% viewport

**Create/Join Group Sheets:**
- Form fields stacked with space-y-4
- Cancel (left) / Create (right) buttons in header
- Dismiss on drag down

### Profile Screen
**Settings List:**
- iOS-style grouped lists
- Section headers: uppercase caption text
- Row height: h-14
- Toggle switches (right-aligned) for preferences
- Disclosure indicators (chevrons) for navigation items

## Animations
**Micro-interactions Only:**
- Card tap: scale-95 active state
- Button press: subtle scale feedback
- Sheet entrance: slide-up with spring animation
- Page transitions: horizontal slide (push/pop navigation)

**Prohibited:**
- Auto-playing animations
- Parallax scrolling effects
- Complex loading spinners (use iOS-style activity indicator)

## Images
**Hero Section (Login/Onboarding):**
- Illustration or abstract graphic representing collaboration/education
- Placement: Top 40% of screen on login
- Style: Modern, clean illustration (avoid photographs)

**Empty States:**
- Simple line illustrations for empty groups, no deadlines, etc.
- Centered with headline + subtext below
- Size: 120x120px to 200x200px

**Profile Avatars:**
- Circular, 40x40px (lists), 80x80px (profile page)
- Default: Initials on solid background

**No hero images on dashboard** - prioritize functional card-based content immediately.

## Accessibility
- All interactive elements: minimum 44x44px touch targets
- Form labels always visible (no placeholder-only inputs)
- Tab focus indicators for keyboard navigation
- Semantic HTML throughout (nav, main, section, article)
# Art Therapy Resources Hub

A comprehensive platform for art therapists, counsellors, and creative practitioners to access trauma-informed resources, digital workbooks, and professional development tools.

**Live Project**: https://art-therapy-hub.dev/projects/2c1d93b5-a1e9-4540-8609-c4e38f475471

## Features


## Quick Start

### For Users
1. **Sign Up**: Create account at `/auth`
2. **Browse**: Explore free resources at `/resources`
3. **Join**: View membership plans at `/pricing`
4. **Access Library**: Sign in to view full library at `/library`

### For Development

```sh
# Clone the repository
git clone <YOUR_GIT_URL>

# Navigate to project
cd <YOUR_PROJECT_NAME>

# Install dependencies
npm i

# Start development server
npm run dev
```

## Creating an Admin User

1. Sign up at `/auth`
2. Open Art Therapy Hub Cloud backend (Database tab)
3. Navigate to `user_roles` table
4. Add new row:
   - `user_id`: Your UUID from `profiles` table
   - `role`: Select `admin`
5. Sign out and back in to access `/admin`

## Sample Data

The database includes 12 sample resources:
- Mindful Breathing Exercise (free)
- Anxiety Relief Workbook
- Art Therapy Assessment Template
- Depression and Color Therapy (free)
- Trauma-Informed Art Activities
- Grounding Techniques Card Set (free)
- And more...

## Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **UI**: Tailwind CSS + shadcn/ui
- **Backend**: Art Therapy Hub Cloud (Supabase)
- **Database**: PostgreSQL with RLS
- **Auth**: Email/Password
- **Storage**: File uploads (avatars, resources)

## Site Structure

### Public Pages
- `/` - Homepage
- `/about` - Mission and values
- `/pricing` - Membership plans
- `/resources` - Public resource preview
- `/contact` - Contact information

### Auth Pages
- `/auth` - Sign up / Sign in
- `/dashboard` - User dashboard
- `/library` - Full resource library
- `/library/:id` - Resource detail
- `/account` - Profile settings

### Admin Pages
- `/admin` - Admin dashboard (requires admin role)

## Database Schema

### Tables
- `profiles` - User profiles
- `user_roles` - Role assignments (admin/member/free)
- `resources` - Art therapy resources
- `comments` - Resource comments
- `likes` - Resource likes
- `orders` - Payment records
- `memberships` - Subscription data
- `activity_logs` - Activity tracking

### Storage
- `resources` - Resource files
- `avatars` - User avatars

## Design System

Calming, trauma-informed palette:
- **Primary**: Soft teal (HSL 180, 45%, 45%)
- **Secondary**: Warm earth (HSL 25, 55%, 88%)
- **Accent**: Gentle green (HSL 160, 40%, 85%)
- **Radius**: 0.75rem (approachable, rounded)

All colors use semantic HSL tokens in `src/index.css`.

## Security

- Row Level Security on all tables
- Role-based access control
- Secure authentication
- Input validation (Zod)
- Protected admin routes

## Deployment

Click Share → Publish in Art Therapy Hub or deploy to Vercel/Netlify.

## Roadmap

### Phase 2 - Engagement
- Direct messaging
- Badge system
- Email notifications

### Phase 3 - Business
- Stripe integration
- Support tickets
- Analytics charts
- CSV/PDF exports

### Phase 4 - Polish
- Advanced search
- Course enrollment
- 1:1 booking

## Contact

**Mindful Arts Therapy**  
📧 sday@mindfulartstherapy.com.au  
📞 +61 421 582 067  
📍 Maryborough, Australia

---

© Mindful Arts Therapy. All rights reserved.

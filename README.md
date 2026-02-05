# 🌟 GlowCraft - Beauty Salon & Spa Booking Platform

A premium, fully responsive beauty salon and spa booking website built with HTML5, CSS3, JavaScript, Netlify Functions, and Supabase.

## ✨ Features

- **Beautiful, Modern UI** with AntiGravity animations
- **Online Appointment Booking System** with real-time slot availability
- **Dynamic Service Management** with admin dashboard
- **Supabase Backend** for secure data storage and authentication
- **Netlify Functions** for serverless backend operations
- **Responsive Design** optimized for mobile, tablet, and desktop
- **Admin Dashboard** for managing services, appointments, and bookings
- **Email Notifications** (integrable with SendGrid/Mailgun)
- **SEO-Friendly** HTML structure

## 🎨 Design Features

- Soft pastel color palette (cream, blush, lavender)
- Smooth animations and transitions
- Minimal typography with excellent readability
- Floating card effects and fade+slide reveals
- Magnetic CTA buttons
- Calm, luxurious visual experience

## 🏗️ Project Structure

```
GlowCraft/
├── netlify/
│   └── functions/
│       ├── getServices.js          # Fetch all services
│       ├── bookAppointment.js       # Book appointment
│       ├── getTimeSlots.js          # Get available time slots
│       ├── sendContactMessage.js    # Handle contact form
│       ├── adminServices.js         # CRUD for services
│       └── adminAppointments.js     # Fetch appointments
├── public/
│   ├── index.html                   # Home page
│   ├── services.html                # Services page
│   ├── booking.html                 # Booking page
│   ├── about.html                   # About page
│   └── contact.html                 # Contact page
├── admin/
│   └── dashboard.html               # Admin dashboard
├── assets/
│   ├── css/
│   │   └── styles.css               # All CSS (variables, animations, responsive)
│   ├── js/
│   │   ├── api.js                   # API utilities
│   │   ├── dom.js                   # DOM manipulation utilities
│   │   └── storage.js               # Local/session storage utilities
│   └── images/                      # Image assets (add your own)
├── netlify.toml                     # Netlify configuration
├── package.json                     # Dependencies
├── .env.example                     # Environment variables template
└── .gitignore                       # Git ignore rules
```

## 🚀 Getting Started

### Prerequisites

- Node.js (v16 or higher)
- Git
- Netlify CLI: `npm install -g netlify-cli`
- A Supabase account (free tier available)
- A GitHub account (for deployment)

### 1. Clone the Repository

```bash
cd GlowCraft
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Set Up Supabase

1. Create a Supabase project at [supabase.com](https://supabase.com)
2. Create the following tables:

#### Services Table
```sql
CREATE TABLE services (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  description TEXT,
  category VARCHAR(100),
  price DECIMAL(10, 2) NOT NULL,
  duration INTEGER NOT NULL,
  icon VARCHAR(10),
  is_active BOOLEAN DEFAULT TRUE,
  created_at TIMESTAMP DEFAULT NOW(),
  updated_at TIMESTAMP DEFAULT NOW()
);
```

#### Appointments Table
```sql
CREATE TABLE appointments (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  phone VARCHAR(20) NOT NULL,
  service_id UUID REFERENCES services(id),
  appointment_date DATE NOT NULL,
  appointment_time TIME NOT NULL,
  notes TEXT,
  status VARCHAR(50) DEFAULT 'confirmed',
  created_at TIMESTAMP DEFAULT NOW()
);
```

#### Contact Messages Table
```sql
CREATE TABLE contact_messages (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  name VARCHAR(255) NOT NULL,
  email VARCHAR(255) NOT NULL,
  subject VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMP DEFAULT NOW()
);
```

3. Enable Row Level Security (RLS) for services (allow public read, admin write)
4. Copy your project URL and anon key

### 4. Configure Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_ANON_KEY=your_anon_key_here
ADMIN_PASSWORD=your_admin_password_here
```

### 5. Run Locally

```bash
netlify dev
```

Visit `http://localhost:8888`

### 6. Add Sample Services

Use the admin dashboard or Supabase console to add services:

Example services:
- **Hair Services**: Haircut, Color, Styling, Bridal Hair
- **Skin Care**: Facials, Chemical Peels, Microdermabrasion
- **Spa**: Massage, Hot Stone, Aromatherapy
- **Bridal**: Full Bridal Package, Makeup, Hair & Makeup

## 📋 Pages

### Home Page (`/`)
- Hero section with CTA
- Featured services preview
- Why Choose Us section
- Dynamic service loading

### Services Page (`/services.html`)
- All services grouped by category
- Service details (price, duration)
- Quick booking links

### Booking Page (`/booking.html`)
- Appointment booking form
- Service selection dropdown
- Date picker with minimum date (today)
- Dynamic time slot availability
- Special requests textarea
- Form validation

### About Page (`/about.html`)
- Company story
- Team member profiles
- Core values

### Contact Page (`/contact.html`)
- Contact information cards
- Contact form
- Location, phone, email details

### Admin Dashboard (`/admin/dashboard.html`)
- **Login** with Supabase Auth
- **Dashboard** with quick stats
- **Appointments** management
- **Services** CRUD operations
- Service enable/disable toggle

## 🔐 Admin Dashboard Access

The admin dashboard is located at `/admin/dashboard.html`

1. Create an admin user in Supabase Auth
2. Log in with email/password
3. Manage services and view appointments

## 🌐 Deployment to Netlify

### 1. Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: GlowCraft booking platform"
git remote add origin https://github.com/yourusername/glowcraft.git
git push -u origin main
```

### 2. Connect to Netlify

```bash
netlify deploy --prod
```

Or connect via Netlify dashboard:
1. Connect your GitHub repository
2. Build command: `npm run build` (or skip if using static site)
3. Publish directory: `public`

### 3. Add Environment Variables

In Netlify dashboard:
1. Site settings → Build & deploy → Environment
2. Add your Supabase credentials:
   - `SUPABASE_URL`
   - `SUPABASE_ANON_KEY`
   - `ADMIN_PASSWORD` (optional)

## 📧 Email Integration (Optional)

To enable email notifications, integrate SendGrid or Mailgun:

### SendGrid Integration

```javascript
// In bookAppointment.js
import sgMail from '@sendgrid/mail';
sgMail.setApiKey(process.env.SENDGRID_API_KEY);

await sgMail.send({
  to: formData.email,
  from: 'hello@glowcraft.com',
  subject: 'Appointment Confirmation',
  html: `Your appointment is confirmed for ${formData.appointment_date} at ${formData.appointment_time}`,
});
```

## 🛠️ Customization

### Colors

Edit CSS variables in `assets/css/styles.css`:

```css
:root {
  --primary-cream: #faf8f3;
  --primary-blush: #f5e6e0;
  --primary-lavender: #e8dff5;
  --accent-rose: #d4a5a5;
  --accent-gold: #c9a961;
}
```

### Animations

Customize animation timing and effects:

```css
@keyframes float {
  0%, 100% { transform: translateY(0px); }
  50% { transform: translateY(-20px); }
}

--transition-smooth: 0.4s cubic-bezier(0.4, 0.0, 0.2, 1);
```

### Services

Add/edit services via:
1. Admin dashboard (`/admin/dashboard.html`)
2. Supabase console
3. API call to `POST /.netlify/functions/adminServices`

## 🔍 SEO Optimization

- Semantic HTML5 structure
- Meta tags for description and theme color
- Proper heading hierarchy
- Alt text support for images
- Mobile-friendly viewport
- Open Graph tags (can be added)

## 🚨 Security Considerations

1. **Row Level Security (RLS)**: Enable in Supabase for tables
2. **Token Validation**: Admin functions verify JWT tokens
3. **CORS**: Configured in netlify.toml
4. **Environment Variables**: Never commit .env files
5. **Input Validation**: Server-side validation on all endpoints

## 📱 Browser Support

- Chrome/Edge (latest 2 versions)
- Firefox (latest 2 versions)
- Safari (latest 2 versions)
- Mobile browsers (iOS Safari, Chrome Android)

## 🎯 Performance Optimization

- Static hosting for fast delivery
- Serverless functions for backend
- CSS variables for reduced redundancy
- Minimal JavaScript (vanilla ES6)
- Responsive images ready (add your own)
- Lazy loading ready for images

## 📊 Analytics Integration (Optional)

Add Google Analytics:

```html
<!-- In head of all pages -->
<script async src="https://www.googletagmanager.com/gtag/js?id=GA_ID"></script>
<script>
  window.dataLayer = window.dataLayer || [];
  function gtag(){dataLayer.push(arguments);}
  gtag('js', new Date());
  gtag('config', 'GA_ID');
</script>
```

## 🐛 Troubleshooting

### Services Not Loading
- Check Supabase connection string
- Verify table exists and has data
- Check browser console for errors
- Ensure `is_active` is set to `true`

### Booking Form Not Submitting
- Verify all required fields are filled
- Check browser console for API errors
- Ensure Netlify Functions are deployed
- Check environment variables are set

### Admin Dashboard Not Loading
- Verify Supabase Auth is enabled
- Check JWT token validity
- Ensure admin user exists in Supabase
- Clear browser cache

## 📚 Resources

- [Supabase Documentation](https://supabase.com/docs)
- [Netlify Functions Guide](https://docs.netlify.com/functions/overview/)
- [Netlify CLI Reference](https://docs.netlify.com/cli/get-started/)
- [MDN Web Docs](https://developer.mozilla.org/)

## 📄 License

This project is open source and available under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit changes (`git commit -m 'Add amazing feature'`)
4. Push to branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📞 Support

For issues, questions, or suggestions:
- Open an issue on GitHub
- Contact: hello@glowcraft.com

---

**Built with ❤️ for beauty professionals and spa owners.**

*Transform your salon into a digital powerhouse with GlowCraft.*

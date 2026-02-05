// Admin Dashboard Configuration
// Update these values with your Supabase project details

// ============================================
// SUPABASE CONFIGURATION
// ============================================

// Get these from your Supabase project:
// 1. Go to https://supabase.com
// 2. Select your project
// 3. Go to Settings → API
// 4. Copy the Project URL and Anon Key

const GLOWCRAFT_CONFIG = {
  // ⚠️ UPDATE THESE WITH YOUR SUPABASE CREDENTIALS ⚠️
  supabaseUrl: 'https://YOUR-PROJECT.supabase.co',
  supabaseAnonKey: 'YOUR_ANON_KEY_HERE',
  
  // Application settings
  appName: 'GlowCraft',
  businessName: 'GlowCraft Beauty Salon & Spa',
  businessPhone: '+1 (555) 123-4567',
  businessEmail: 'hello@glowcraft.com',
  businessAddress: '123 Wellness Boulevard, Beauty City, BC 12345',
  
  // Operating hours
  operatingHours: {
    weekday: { start: '09:00', end: '21:00' },
    weekend: { start: '10:00', end: '18:00' }
  },
  
  // Time slot settings (in minutes)
  timeSlotDuration: 30,
  
  // Booking settings
  minDaysInAdvance: 1,
  maxDaysInAdvance: 90,
  
  // Service categories
  serviceCategories: [
    'Hair',
    'Skin',
    'Spa',
    'Nails',
    'Bridal',
    'Wellness'
  ]
};

// ============================================
// USAGE IN ADMIN DASHBOARD
// ============================================

// 1. In admin/dashboard.html, find these lines:
//
//    const supabaseUrl = 'YOUR_SUPABASE_URL';
//    const supabaseAnonKey = 'YOUR_SUPABASE_ANON_KEY';
//
// 2. Replace with:
//
//    const supabaseUrl = GLOWCRAFT_CONFIG.supabaseUrl;
//    const supabaseAnonKey = GLOWCRAFT_CONFIG.supabaseAnonKey;

// ============================================
// ENVIRONMENT VARIABLES (Netlify)
// ============================================

// In Netlify Dashboard, add these to Build & Deploy → Environment:
//
// Name: SUPABASE_URL
// Value: https://your-project.supabase.co
//
// Name: SUPABASE_ANON_KEY
// Value: your_anon_key_here
//
// These will be used by Netlify Functions (serverless backend)

// ============================================
// LOCAL DEVELOPMENT (.env file)
// ============================================

// Create a .env file in the root directory:
//
// SUPABASE_URL=https://your-project.supabase.co
// SUPABASE_ANON_KEY=your_anon_key_here
// ADMIN_PASSWORD=your_admin_password
//
// Load this in Netlify Functions with: process.env.SUPABASE_URL

// ============================================
// SUPABASE SETUP CHECKLIST
// ============================================

// Before deploying, ensure you have:
//
// ✅ Created Supabase project
// ✅ Created 'services' table
// ✅ Created 'appointments' table
// ✅ Created 'contact_messages' table
// ✅ Added sample services
// ✅ Enabled Authentication (Email provider)
// ✅ Created admin user
// ✅ Enabled Row Level Security (RLS)
// ✅ Applied RLS policies to tables
// ✅ Copied Project URL
// ✅ Copied Anon Key
// ✅ Added credentials to .env file
// ✅ Added credentials to Netlify environment
// ✅ Updated admin dashboard with credentials

// ============================================
// ADMIN LOGIN CREDENTIALS
// ============================================

// Create admin user in Supabase:
//
// 1. Go to Supabase Dashboard
// 2. Click "Authentication" → "Users"
// 3. Click "Add user"
// 4. Enter email and password
// 5. Click "Create user"
//
// Use these credentials to log into: /admin/dashboard.html

// ============================================
// DATABASE TABLE STRUCTURE
// ============================================

// services
// ├── id (UUID, Primary Key)
// ├── name (VARCHAR 255)
// ├── description (TEXT)
// ├── category (VARCHAR 100)
// ├── price (DECIMAL 10,2)
// ├── duration (INTEGER - minutes)
// ├── icon (VARCHAR 10 - emoji)
// ├── is_active (BOOLEAN)
// ├── created_at (TIMESTAMP)
// └── updated_at (TIMESTAMP)

// appointments
// ├── id (UUID, Primary Key)
// ├── name (VARCHAR 255)
// ├── email (VARCHAR 255)
// ├── phone (VARCHAR 20)
// ├── service_id (UUID, Foreign Key → services.id)
// ├── appointment_date (DATE)
// ├── appointment_time (TIME)
// ├── notes (TEXT)
// ├── status (VARCHAR 50)
// └── created_at (TIMESTAMP)

// contact_messages
// ├── id (UUID, Primary Key)
// ├── name (VARCHAR 255)
// ├── email (VARCHAR 255)
// ├── subject (VARCHAR 255)
// ├── message (TEXT)
// ├── read (BOOLEAN)
// └── created_at (TIMESTAMP)

// ============================================
// API ENDPOINTS (Netlify Functions)
// ============================================

// GET /.netlify/functions/getServices
// Returns all active services
// Response: Array of service objects

// POST /.netlify/functions/bookAppointment
// Create new appointment
// Body: { name, email, phone, service_id, appointment_date, appointment_time, notes }
// Response: { message, appointment }

// GET /.netlify/functions/getTimeSlots?serviceId=ID&date=DATE
// Get available time slots for service on date
// Response: Array of { time } objects

// POST /.netlify/functions/sendContactMessage
// Save contact form message
// Body: { name, email, subject, message }
// Response: { message }

// ============================================
// TROUBLESHOOTING
// ============================================

// Issue: Services not loading
// Solution: 
// - Check SUPABASE_URL and SUPABASE_ANON_KEY
// - Ensure services table has data
// - Check browser console for errors
// - Verify is_active = true for services

// Issue: Bookings not saving
// Solution:
// - Verify SUPABASE_URL is correct
// - Check Netlify Functions are deployed
// - Review Supabase RLS policies
// - Check appointment time slots aren't double booked

// Issue: Admin dashboard not loading
// Solution:
// - Ensure Supabase Auth is enabled
// - Create admin user in Supabase
// - Clear browser cache
// - Check JWT token validity

// ============================================
// ADDITIONAL RESOURCES
// ============================================

// Supabase Docs: https://supabase.com/docs
// Netlify Docs: https://docs.netlify.com
// Netlify Functions: https://docs.netlify.com/functions/overview
// Project GitHub: https://github.com/yourusername/glowcraft

// ============================================

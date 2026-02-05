// Supabase Configuration & Client Setup
const SUPABASE_URL = process.env.SUPABASE_URL || 'https://your-project.supabase.co';
const SUPABASE_ANON_KEY = process.env.SUPABASE_ANON_KEY || 'your-anon-key';

// Initialize Supabase client (browser-side)
let supabaseClient = null;

async function initializeSupabase() {
  if (typeof window !== 'undefined' && window.supabase) {
    const { createClient } = window.supabase;
    supabaseClient = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
    console.log('✅ Supabase initialized');
    return supabaseClient;
  }
}

// Fetch all services from Supabase
async function fetchServices() {
  try {
    const response = await fetch('/.netlify/functions/getServices');
    if (!response.ok) throw new Error('Failed to fetch services');
    return await response.json();
  } catch (error) {
    console.error('❌ Error fetching services:', error);
    return [];
  }
}

// Submit appointment booking
async function submitBooking(formData) {
  try {
    const response = await fetch('/.netlify/functions/bookAppointment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(formData),
    });

    if (!response.ok) throw new Error('Failed to submit booking');
    const result = await response.json();
    return result;
  } catch (error) {
    console.error('❌ Error submitting booking:', error);
    throw error;
  }
}

// Fetch available time slots for a service on a specific date
async function fetchTimeSlots(serviceId, date) {
  try {
    const response = await fetch(
      `/.netlify/functions/getTimeSlots?serviceId=${serviceId}&date=${date}`
    );
    if (!response.ok) throw new Error('Failed to fetch time slots');
    return await response.json();
  } catch (error) {
    console.error('❌ Error fetching time slots:', error);
    return [];
  }
}

// Format date for display
function formatDate(dateString) {
  const options = { year: 'numeric', month: 'long', day: 'numeric' };
  return new Date(dateString).toLocaleDateString('en-US', options);
}

// Format time for display
function formatTime(timeString) {
  const [hours, minutes] = timeString.split(':');
  const hour = parseInt(hours);
  const ampm = hour >= 12 ? 'PM' : 'AM';
  const displayHour = hour % 12 || 12;
  return `${displayHour}:${minutes} ${ampm}`;
}

// Validate email
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate phone number
function isValidPhone(phone) {
  const phoneRegex = /^\+?1?\d{9,15}$/;
  return phoneRegex.test(phone.replace(/\D/g, ''));
}

export {
  initializeSupabase,
  fetchServices,
  submitBooking,
  fetchTimeSlots,
  formatDate,
  formatTime,
  isValidEmail,
  isValidPhone,
};

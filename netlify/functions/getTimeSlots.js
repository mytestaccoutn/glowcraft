import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

// Available time slots (in 30-minute intervals)
const AVAILABLE_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '13:00', '13:30', '14:00', '14:30',
  '15:00', '15:30', '16:00', '16:30', '17:00', '17:30',
  '18:00', '18:30', '19:00'
];

export const handler = async (event) => {
  // Only allow GET requests
  if (event.httpMethod !== 'GET') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method not allowed' }),
    };
  }

  try {
    const serviceId = event.queryStringParameters?.serviceId;
    const date = event.queryStringParameters?.date;

    if (!serviceId || !date) {
      return {
        statusCode: 400,
        body: JSON.stringify({ message: 'Missing serviceId or date' }),
      };
    }

    // Get service duration
    const { data: serviceData, error: serviceError } = await supabase
      .from('services')
      .select('duration')
      .eq('id', serviceId)
      .single();

    if (serviceError || !serviceData) {
      return {
        statusCode: 404,
        body: JSON.stringify({ message: 'Service not found' }),
      };
    }

    const serviceDuration = serviceData.duration; // in minutes

    // Get booked appointments for the date
    const { data: bookedAppointments, error: appointmentError } = await supabase
      .from('appointments')
      .select('appointment_time')
      .eq('service_id', serviceId)
      .eq('appointment_date', date);

    if (appointmentError) {
      console.error('Error fetching appointments:', appointmentError);
      return {
        statusCode: 500,
        body: JSON.stringify({ message: 'Failed to fetch appointments' }),
      };
    }

    const bookedTimes = bookedAppointments?.map((apt) => apt.appointment_time) || [];

    // Filter available slots
    const availableSlots = AVAILABLE_SLOTS.filter((slot) => {
      // Check if this slot is already booked
      if (bookedTimes.includes(slot)) {
        return false;
      }

      // Check if there's enough time until closing (9 PM = 21:00)
      const [hours, minutes] = slot.split(':').map(Number);
      const slotEnd = hours * 60 + minutes + serviceDuration;
      const closingTime = 21 * 60; // 9 PM

      return slotEnd <= closingTime;
    });

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify(
        availableSlots.map((time) => ({ time }))
      ),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};

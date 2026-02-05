import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export const handler = async (event) => {
  // Only allow POST requests
  if (event.httpMethod !== 'POST') {
    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method not allowed' }),
    };
  }

  try {
    const body = JSON.parse(event.body || '{}');

    // Validate required fields
    const requiredFields = ['name', 'email', 'phone', 'service_id', 'appointment_date', 'appointment_time'];
    for (const field of requiredFields) {
      if (!body[field]) {
        return {
          statusCode: 400,
          body: JSON.stringify({ message: `Missing required field: ${field}` }),
        };
      }
    }

    // Insert appointment into Supabase
    const { data, error } = await supabase.from('appointments').insert([
      {
        name: body.name,
        email: body.email,
        phone: body.phone,
        service_id: body.service_id,
        appointment_date: body.appointment_date,
        appointment_time: body.appointment_time,
        notes: body.notes || '',
        status: 'confirmed',
      },
    ]);

    if (error) {
      console.error('Supabase error:', error);
      return {
        statusCode: 500,
        body: JSON.stringify({ message: 'Failed to create appointment', error: error.message }),
      };
    }

    // TODO: Send confirmation email to user
    // This would integrate with a service like SendGrid or Mailgun

    return {
      statusCode: 200,
      headers: {
        'Content-Type': 'application/json',
        'Access-Control-Allow-Origin': '*',
      },
      body: JSON.stringify({
        message: 'Appointment booked successfully',
        appointment: data,
      }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};

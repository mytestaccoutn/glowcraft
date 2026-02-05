import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL;
const supabaseKey = process.env.SUPABASE_ANON_KEY;
const supabase = createClient(supabaseUrl, supabaseKey);

export const handler = async (event) => {
  // Handle CORS preflight
  if (event.httpMethod === 'OPTIONS') {
    return {
      statusCode: 200,
      headers: {
        'Access-Control-Allow-Origin': '*',
        'Access-Control-Allow-Headers': 'Content-Type',
        'Access-Control-Allow-Methods': 'GET, POST, PUT, DELETE',
      },
    };
  }

  try {
    // Get auth token from headers
    const authHeader = event.headers.authorization;
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: 'Unauthorized' }),
      };
    }

    const token = authHeader.substring(7);

    // Verify token with Supabase
    const { data: user, error } = await supabase.auth.getUser(token);
    if (error || !user) {
      return {
        statusCode: 401,
        body: JSON.stringify({ message: 'Invalid token' }),
      };
    }

    if (event.httpMethod === 'GET') {
      // Fetch all services
      const { data, error: fetchError } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: false });

      if (fetchError) {
        return {
          statusCode: 500,
          body: JSON.stringify({ message: 'Failed to fetch services' }),
        };
      }

      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify(data),
      };
    }

    if (event.httpMethod === 'POST') {
      // Create new service
      const body = JSON.parse(event.body);

      const { data, error: insertError } = await supabase.from('services').insert([
        {
          name: body.name,
          description: body.description,
          category: body.category,
          price: body.price,
          duration: body.duration,
          icon: body.icon || '✨',
          is_active: true,
        },
      ]);

      if (insertError) {
        return {
          statusCode: 500,
          body: JSON.stringify({ message: 'Failed to create service' }),
        };
      }

      return {
        statusCode: 201,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({ message: 'Service created', data }),
      };
    }

    if (event.httpMethod === 'PUT') {
      // Update service
      const body = JSON.parse(event.body);
      const serviceId = event.queryStringParameters?.id;

      if (!serviceId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ message: 'Service ID required' }),
        };
      }

      const { data, error: updateError } = await supabase
        .from('services')
        .update({
          name: body.name,
          description: body.description,
          category: body.category,
          price: body.price,
          duration: body.duration,
          icon: body.icon,
          is_active: body.is_active,
        })
        .eq('id', serviceId);

      if (updateError) {
        return {
          statusCode: 500,
          body: JSON.stringify({ message: 'Failed to update service' }),
        };
      }

      return {
        statusCode: 200,
        headers: {
          'Content-Type': 'application/json',
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({ message: 'Service updated', data }),
      };
    }

    if (event.httpMethod === 'DELETE') {
      // Delete service
      const serviceId = event.queryStringParameters?.id;

      if (!serviceId) {
        return {
          statusCode: 400,
          body: JSON.stringify({ message: 'Service ID required' }),
        };
      }

      const { error: deleteError } = await supabase.from('services').delete().eq('id', serviceId);

      if (deleteError) {
        return {
          statusCode: 500,
          body: JSON.stringify({ message: 'Failed to delete service' }),
        };
      }

      return {
        statusCode: 200,
        headers: {
          'Access-Control-Allow-Origin': '*',
        },
        body: JSON.stringify({ message: 'Service deleted' }),
      };
    }

    return {
      statusCode: 405,
      body: JSON.stringify({ message: 'Method not allowed' }),
    };
  } catch (error) {
    console.error('Error:', error);
    return {
      statusCode: 500,
      body: JSON.stringify({ message: 'Internal server error' }),
    };
  }
};

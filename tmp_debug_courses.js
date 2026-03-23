import { createClient } from './src/utils/supabase/server.js';

async function check() {
    const supabase = await createClient();
    const { data, error } = await supabase.from('courses').select('id, title, thumbnail_url');
    console.log('Courses:', JSON.stringify(data, null, 2));
    if (error) console.error('Error:', error);
}

check();


import { createClient } from './src/utils/supabase/server.js';

async function check() {
    const supabase = await createClient();
    const { data, error } = await supabase.from('user_courses').select('*, users(*), courses(*)').limit(1);
    console.log('Sample record:', JSON.stringify(data, null, 2));
    console.log('Error:', error);
}

check();

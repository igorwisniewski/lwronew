
import { createClient } from './src/utils/supabase/server'

async function checkAccess() {
    const supabase = await createClient()
    const { data, error } = await supabase.from('user_courses').select('*, courses(title)').order('granted_at', { ascending: false }).limit(5)
    
    if (error) {
        console.error('Error fetching access data:', error)
        return
    }
    
    console.log('Recent Course Access Grants:')
    console.table(data)
}

checkAccess()

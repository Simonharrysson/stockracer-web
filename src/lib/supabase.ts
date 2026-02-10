import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'https://zyjigmqxgcgonusllhyi.supabase.co'
const supabaseAnonKey = 'sb_publishable_y6istsEfY__KjPIT7KibFA_SO0d4KkC'

export const supabase = createClient(supabaseUrl, supabaseAnonKey)

import { supabase } from './src/lib/supabase'

async function checkGames() {
  const { count, error } = await supabase
    .from('games')
    .select('*', { count: 'exact', head: true })
    .eq('status', 'active') // guessing status column

  console.log('Active games count:', count)
  console.log('Error:', error)
}

checkGames()

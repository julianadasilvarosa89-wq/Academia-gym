import { createClient } from '@supabase/supabase-js'

const url = 'https://dttkhybhlozxodpgewrm.supabase.co'
const chave = 'sb_publishable_frEvQbPHWZZxaHQ4KuIqHA_5bihbRNA'

export const supabase = createClient(url, chave)
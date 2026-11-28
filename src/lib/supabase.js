import { createClient } from '@supabase/supabase-js'

// Берем ключи из нашего .env файла
const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
const supabaseKey = import.meta.env.VITE_SUPABASE_ANON_KEY

// Создаем клиент для работы с базой
export const supabase = createClient(supabaseUrl, supabaseKey)
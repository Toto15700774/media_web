import { createClient } from '@supabase/supabase-js'

// 會自動帶上/rest/v1/，所以url只要到.co即可
const supabaseUrl = 'https://ytuilqofyltituorkpvz.supabase.co'
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Inl0dWlscW9meWx0aXR1b3JrcHZ6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzgzOTMyOTksImV4cCI6MjA5Mzk2OTI5OX0.wuOnukiNihbVQ16_yIzD9rZFpilQ0kVge3TVEkoQLlo'

export const supabase = createClient(
  supabaseUrl,
  supabaseKey
)
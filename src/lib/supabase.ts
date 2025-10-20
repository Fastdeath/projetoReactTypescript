import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://ihepowefjfqhhwjuppcy.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImloZXBvd2VmamZxaGh3anVwcGN5Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjA4ODQ0OTMsImV4cCI6MjA3NjQ2MDQ5M30.e0Dc2uYf63IjFi55vNq1N7nJlnJ9U5DXKGvjMmlIA5I'; // Substitua pela chave anon pública do seu projeto Supabase

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://prpxypkjvvoeyzejiiwm.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InBycHh5cGtqdnZvZXl6ZWppaXdtIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjY0Mjk3NjEsImV4cCI6MjA4MjAwNTc2MX0.p7dsFyKiBHvnRM3hSln4P5MUkwwTlVpu6j5K06ImClk';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

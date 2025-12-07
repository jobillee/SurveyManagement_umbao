import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
// Try multiple possible env variable names
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_PUBLISHABLE_DEFAULT_KEY || 
                        import.meta.env.VITE_SUPABASE_ANON_KEY ||
                        import.meta.env.VITE_SUPABASE_KEY;

console.log('Supabase URL:', supabaseUrl ? 'Found' : 'Not found');
console.log('Supabase Key:', supabaseAnonKey ? 'Found' : 'Not found');

if (!supabaseUrl || !supabaseAnonKey) {
  console.warn('Supabase credentials not found. Please check your .env file');
}

export const supabase = createClient(
  supabaseUrl || 'https://placeholder.supabase.co',
  supabaseAnonKey || 'placeholder-key'
);

// Auth helper functions
export const signUp = async (email, password, fullName, role) => {
  // First, sign up with Supabase Auth
  const { data: authData, error: authError } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: {
        full_name: fullName,
        role: role
      }
    }
  });

  if (authError) {
    return { data: null, error: authError };
  }

  // Then create the user profile in our users table
  if (authData.user) {
    const { data: profileData, error: profileError } = await supabase
      .from('users')
      .insert({
        auth_id: authData.user.id,
        email: email,
        full_name: fullName,
        role: role,
        is_active: true
      })
      .select()
      .single();

    if (profileError) {
      console.error('Profile creation error:', profileError);
      // Still return success since auth worked - profile can be created later
      return { data: authData, error: null };
    }

    return { data: { ...authData, profile: profileData }, error: null };
  }

  return { data: authData, error: null };
};

export const signIn = async (email, password) => {
  const { data, error } = await supabase.auth.signInWithPassword({
    email,
    password
  });
  
  if (error) {
    return { data: null, error };
  }

  // Check if user profile exists, if not create it
  if (data.user) {
    const { data: profile, error: profileError } = await supabase
      .from('users')
      .select('*')
      .eq('auth_id', data.user.id)
      .single();

    // If no profile exists, try to find by email or create one
    if (profileError || !profile) {
      const existingProfile = await supabase
        .from('users')
        .select('*')
        .eq('email', data.user.email)
        .single();

      if (existingProfile.data) {
        // Update existing profile with auth_id
        await supabase
          .from('users')
          .update({ auth_id: data.user.id })
          .eq('email', data.user.email);
      } else {
        // Create new profile
        await supabase
          .from('users')
          .insert({
            auth_id: data.user.id,
            email: data.user.email,
            full_name: data.user.user_metadata?.full_name || data.user.email.split('@')[0],
            role: data.user.user_metadata?.role || 'student',
            is_active: true
          });
      }
    }
  }

  return { data, error: null };
};

export const signOut = async () => {
  const { error } = await supabase.auth.signOut();
  return { error };
};

export const getCurrentUser = async () => {
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) return null;
  
  // Try to find by auth_id first, then by email
  let { data: profile } = await supabase
    .from('users')
    .select('*, departments(name)')
    .eq('auth_id', user.id)
    .single();
    
  if (!profile) {
    // Fallback to email lookup
    const { data: emailProfile } = await supabase
      .from('users')
      .select('*, departments(name)')
      .eq('email', user.email)
      .single();
    profile = emailProfile;
  }
    
  return profile;
};


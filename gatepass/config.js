// GatePass configuration. This is the only file you edit to host your own copy.
// Supabase → Project Settings → API: copy the Project URL and the anon / public key.
// The anon key is meant to be public; Row Level Security in schema.sql protects the data.
// Never put the service_role key here.
window.GATEPASS = {
  supabaseUrl: "https://zysjzwejwxcoynfodyqm.supabase.co",
  supabaseAnonKey: "sb_publishable_c2-ix8lpiiQ07QKi75Cn8w_pUroFLCp",

  // Organiser sign-in methods.
  // emailSignIn: magic link by email (works out of the box on a new Supabase project).
  // googleSignIn: "Continue with Google" (needs the Google provider set up in Supabase → Authentication → Providers).
  emailSignIn: true,
  googleSignIn: false,
};

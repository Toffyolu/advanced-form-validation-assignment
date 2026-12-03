## Supabase Setup

1. Create a Supabase project.
2. Install the required packages:
   - @supabase/supabase-js
   - @react-native-async-storage/async-storage
   - react-native-url-polyfill
3. Create a `.env` file in the project root.
4. Add the following environment variables:

   EXPO_PUBLIC_SUPABASE_URL=your_project_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key

5. Make sure `.env` is listed in `.gitignore`.
6. The app uses `src/lib/supabase.ts` to create the Supabase client and persist authentication sessions with AsyncStorage.
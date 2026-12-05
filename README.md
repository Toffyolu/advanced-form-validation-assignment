# Advanced Form Validation — Authentication Integration

An Expo and React Native app integrating Supabase Auth. The app includes a validated sign-up form, a sign-in form UI, session restoration, and routes protected by the user's authentication state. Forms use React Hook Form and Zod.

## Features

- **Sign Up** — creates an account with Supabase Auth and displays loading, success, and error states.
- **Sign In** — validated form UI is present, but its submit handler is not yet connected to Supabase.
- **Sign Out** — not yet implemented in the app.
- **Form validation** — React Hook Form and Zod schemas with field-level error messages.
- **Session restoration** — restores a saved Supabase session on launch and listens for auth changes.
- **Protected routes** — signed-out users see the auth screen; the Employee screen is available to signed-in users through Expo Router `Stack.Protected`.

## Tech Stack

- Expo SDK 58 and React Native
- Expo Router
- Supabase (`@supabase/supabase-js`) with AsyncStorage session persistence
- React Hook Form and Zod
- TypeScript

## Project Structure

```text
src/
  app/
    _layout.tsx          # Auth provider, session loading, and protected routes
    index.tsx            # Re-exports the sign-up/sign-in UI from App.tsx
    (app)/
      _layout.tsx        # Tabs for authenticated users
      employee.tsx       # Protected Employee Information form
  components/
    LoadingScreen.tsx    # Shown while restoring the session
  context/
    AuthContext.tsx      # Session state and Supabase auth listener
  forms/
    employeeSchema.ts    # Zod schema for the Employee form
    formStyles.ts        # Shared form styles
  lib/
    supabase.ts          # Supabase client and AsyncStorage session config
```

## Setup

1. Clone the repository and enter the project directory:

   ```bash
   git clone https://github.com/Toffyolu/advanced-form-validation-assignment.git
   cd advanced-form-validation-assignment
   ```

2. Install dependencies:

   ```bash
   npm install
   ```

3. Create a `.env` file in the project root with your Supabase project URL and publishable key:

   ```dotenv
   EXPO_PUBLIC_SUPABASE_URL=your_project_url
   EXPO_PUBLIC_SUPABASE_ANON_KEY=your_publishable_key
   ```

   Keep real credentials private. `.env` is ignored by Git; do not commit it.

4. Start the app:

   ```bash
   npx expo start
   ```

   Press `a` to open an Android emulator or scan the QR code with Expo Go.

## Supabase Setup

1. Create a project at [supabase.com](https://supabase.com).
2. In Supabase, enable the Email provider under **Authentication → Sign In / Providers**.
3. For testing, configure email confirmation according to your team's testing needs.
4. Find the Project URL and publishable key in **Project Settings → API**.
5. Add those values to the local `.env` file as shown above.
6. `src/lib/supabase.ts` configures the client to persist sessions with AsyncStorage.

## Validation

Run the TypeScript check and linter:

```bash
npx tsc --noEmit
npx expo lint
```

## Team and Attribution

See [ATTRIBUTION.md](./ATTRIBUTION.md) for contributor details.

# Attribution

This file summarizes contributions present in the repository's authentication integration.

| Contributor | Contribution |
| --- | --- |
| Oluwatofunmi Dorcas Olutimehin | Set up the Supabase project connection and client, documented Supabase setup, configured `.env` to be ignored, and connected the sign-up form to Supabase Auth with loading, success, and error handling. |
| Ghazal Azarniakorabbaslo | Built the Employee Information form and its React Hook Form/Zod validation, field-level error feedback, and submit/reset states; connected sign-in and sign-out to Supabase with loading and error feedback. |
| Morolake Oniye | Added auth session restoration and change handling, a session-loading screen, and protected routing for authenticated app screens. |

Sign-in and sign-out use Supabase Auth. The auth flow should be exercised with a configured Supabase project before claiming end-to-end testing is complete.

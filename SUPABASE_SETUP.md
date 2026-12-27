# Supabase setup from an Android phone
Use Chrome with "Desktop site" on.

## 1. Create the project
1. supabase.com > Start your project > sign in > New project. Choose a name, a strong database password and a region near your students. Wait until it is ready.

## 2. Database and storage
1. SQL Editor > New query. Paste all of `supabase/01_schema.sql` > Run.
2. New query. Paste `supabase/02_storage.sql` > Run.
3. Never run `local_test.sql` in Supabase.

## 3. Run the app (GitHub Codespaces)
1. Upload the ZIP into a Codespace, then: `unzip -o sk-helpers-source.zip && npm install`
2. `cp .env.example .env.local`
3. In Supabase open Connect (or Settings > API Keys). Copy the Project URL and the **publishable** key (or legacy anon key) into `.env.local`. NEVER use the secret or service_role key.
4. `npm run dev`, open the Ports tab, open port 5173. Keep the port private.

## 4. Auth settings
Authentication > URL Configuration: set Site URL to the exact address of the app (ending in `/`), and add that address followed by `**` to Redirect URLs.
Keep "Confirm email" on. The built-in email service is only for testing with your team's addresses and is heavily rate limited; add custom SMTP before launch.

## 5. Make yourself the Owner
Register in the app, confirm the email, then run `supabase/03_make_owner.sql` with your address. Sign out and in again.

## 6. Authentication tests
- Register, confirm, sign in (open email links in the same browser you used to request them).
- Sign out, then open `#/student`: you should land on Sign in.
- As a student open `#/admin`: you should be sent to the student side.
- Forgot password > open the link > set a new password > sign in with it.
- As Owner, `#/admin` opens.

## 7. Database tests (SQL Editor)
- `select tablename,rowsecurity from pg_tables where schemaname='public';` every row true.
- `select role,count(*) from profiles group by role;` only your account is admin.
- Table Editor > question_keys: policy `admin_all` only.

## Not connected yet
The screens for courses, question bank, quiz creator, attempts, results, announcements and image uploads still use in-memory demo data.

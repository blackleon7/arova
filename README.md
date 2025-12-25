# Arova

Parent-focused AI Q&A

## Local Development

### 1. Set up Supabase

1.  Create a new project on [Supabase](https://supabase.com/).
2.  Go to the "SQL Editor" and run the SQL script in `supabase/migrations/schema.sql` to create the necessary tables.
3.  Go to "Project Settings" > "API" and get your "Project URL" and "anon" "public" key.
4.  Create a `.env.local` file in the root of the project and add your Supabase URL and anon key:

    ```bash
    NEXT_PUBLIC_SUPABASE_URL=your-supabase-url
    NEXT_PUBLIC_SUPABASE_ANON_KEY=your-supabase-anon-key
    ```

### 2. Install dependencies and run the app

```bash
npm install
npm run dev
```

The app will be available at `http://localhost:3000`.

### 3. Deploy the Edge Function

1.  Install the Supabase CLI:

    ```bash
    npm install -g supabase
    ```

2.  Log in to the Supabase CLI:

    ```bash
    supabase login
    ```

3.  Link your project:

    ```bash
    supabase link --project-ref your-project-id
    ```

4.  Deploy the function:

    ```bash
    supabase functions deploy ask-arova
    ```
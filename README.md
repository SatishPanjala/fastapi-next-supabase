 
FASTAPI + NEXT.JS + SUPABASE (auth.users) example

Summary:
- Frontend (Next.js) calls backend endpoint POST /users
- Backend (FastAPI) uses SUPABASE_SERVICE_ROLE_KEY to call supabase.auth.admin.list_users()
- Backend returns user list to frontend

ENV (backend):
- SUPABASE_URL=https://<your-project>.supabase.co
- SUPABASE_SERVICE_ROLE_KEY=sb_... (or sb_secret_... , server-side only)
- ALLOWED_ORIGINS=https://your-frontend-domain.com  # or * for dev

ENV (frontend):
- NEXT_PUBLIC_API_URL=https://your-backend-domain  # must be set in Vercel env

Local dev:
1) Backend:
   cd backend
   python -m venv venv
   venv\\Scripts\\activate (Windows) or source venv/bin/activate (mac/linux)
   pip install -r requirements.txt
   set SUPABASE_URL=...
   set SUPABASE_SERVICE_ROLE_KEY=...
   uvicorn main:app --reload

2) Frontend:
   cd frontend
   npm install
   set NEXT_PUBLIC_API_URL=http://localhost:8000
   npm run dev

Deploy suggestions:
- Deploy frontend to Vercel (set NEXT_PUBLIC_API_URL to your backend URL in Vercel env)
- Deploy backend to Render / Railway / Cloud Run (set SUPABASE keys in env)
  - Using Render: connect repo, set start command to `uvicorn main:app --host 0.0.0.0 --port 8000`
  - Or use the Dockerfile

Security:
- NEVER expose SUPABASE_SERVICE_ROLE_KEY in the browser.
- Consider creating a limited admin role or using RLS and a separate public table for non-admin readers.

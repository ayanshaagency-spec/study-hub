# Free-for-dev hosting (temporary Study Hub demo)

This deployment profile is for a student-facing demonstration and development
testing only. It does not replace the persistent production deployment profile
in `render.yaml`.

## Provider

The free Render web-service tier is used for the temporary demo because the
existing application is a Node.js 24 + Express server that serves the Vite
build and uses Node's built-in SQLite API. This avoids a premature database
migration or a rewrite of the existing backend.

Blueprint: `render-free.yaml`

## Important data limitation

The free service does not attach a persistent disk. The SQLite database and
local backup directory are placed under `/tmp` and can be erased when the
service sleeps, restarts, or is redeployed. Free instances may sleep after
inactivity and take time to wake.

- Use sample/demo accounts and non-sensitive test data only.
- Do not invite real students to register or enter personal information.
- Do not treat local backups as disaster recovery.
- Never copy production data into this service.
- A restart or redeploy may reset the demo database and its administrator.
- For persistent student accounts, progress, bookmarks, and quiz attempts,
  use an approved persistent hosting/database design before public production.

## Required dashboard secrets

When creating the service from the Blueprint, set these values privately in
the provider dashboard:

- `SESSION_SECRET`: at least 32 random bytes.
- `ADMIN_EMAIL`: a valid demo administrator email.
- `ADMIN_PASSWORD`: at least 16 characters, unique to this demo.

Do not commit secret values or paste them into chat.

## Deployment steps

1. Review and merge the hosting-readiness pull request into `main`.
2. In Render, create a Blueprint Instance from this repository and select
   `render-free.yaml`.
3. Confirm the service is named `study-hub-dev` and the plan is Free.
4. Add the three secrets above in the dashboard.
5. Trigger the first deploy manually (automatic deploy is intentionally off).
6. Verify `/api/health`, student registration/login, dashboard, syllabus,
   notes, lectures, and admin routes.
7. Share the URL only as a demo and explain the reset/sleep limitation.

No production database, persistent storage, existing Render service, or paid
resource is modified by this profile.

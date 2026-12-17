# Local OPES setup

## Prerequisites

- SQL Server running locally with database `OPES`.
- Java 21 and Maven.
- Node.js and npm.
- SQL Server JDBC authentication DLL at `%USERPROFILE%\.opes\sql-auth\x64`.

## Start Backend

From the repository root:

```powershell
cd backend
mvn.cmd -DskipTests package
.\run-local.ps1
```

The script asks for a local admin password and supplies the required JWT, database, CORS and media settings for the current process only. No secrets are written to the repository.

## Start Frontend

In a second terminal:

```powershell
cd frontend
$env:OPES_API_URL = "http://localhost:8080"
npm run dev
```

Open `http://localhost:3000` and use `/admin/login`.

## Verification

```powershell
Invoke-WebRequest http://localhost:8080/actuator/health
Invoke-WebRequest http://localhost:3000/ka
```

Then verify Admin login, draft save, publish, image selection and the corresponding public page in all three locales.

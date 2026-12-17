param(
    [string]$AdminEmail = "admin@opes.local",
    [string]$AdminPassword
)

if ([string]::IsNullOrWhiteSpace($AdminPassword)) {
    $AdminPassword = Read-Host "Local admin password (minimum 10 characters)" -AsSecureString
    $ptr = [Runtime.InteropServices.Marshal]::SecureStringToBSTR($AdminPassword)
    try { $AdminPassword = [Runtime.InteropServices.Marshal]::PtrToStringBSTR($ptr) }
    finally { [Runtime.InteropServices.Marshal]::ZeroFreeBSTR($ptr) }
}

if ($AdminPassword.Length -lt 10) { throw "Admin password must contain at least 10 characters." }

$env:OPES_DB_URL = "jdbc:sqlserver://localhost:1433;databaseName=OPES;integratedSecurity=true;encrypt=true;trustServerCertificate=true"
$env:OPES_CORS_ORIGINS = "http://localhost:3000"
$env:OPES_JWT_ISSUER = "opes-api"
$env:OPES_JWT_SECRET = if ($env:OPES_JWT_SECRET) { $env:OPES_JWT_SECRET } else { [Convert]::ToBase64String((1..32 | ForEach-Object { Get-Random -Maximum 256 })) }
$env:OPES_ADMIN_EMAIL = $AdminEmail
$env:OPES_ADMIN_PASSWORD = $AdminPassword
$env:OPES_ADMIN_NAME = "Local Administrator"
$env:OPES_MEDIA_DIR = Join-Path $PSScriptRoot "data\media"

New-Item -ItemType Directory -Force -Path $env:OPES_MEDIA_DIR | Out-Null
$jar = Join-Path $PSScriptRoot "target\opes-api-0.0.1-SNAPSHOT.jar"
if (-not (Test-Path $jar)) { throw "Backend jar not found. Run: mvn.cmd -DskipTests package" }
$authDir = Join-Path $env:USERPROFILE ".opes\sql-auth\x64"
if (-not (Test-Path (Join-Path $authDir "mssql-jdbc_auth-13.6.2.x64.dll"))) {
    throw "SQL Server authentication DLL not found at $authDir"
}

Write-Host "Starting OPES API on http://localhost:8080"
java "-Djava.library.path=$authDir" -jar $jar --server.port=8080

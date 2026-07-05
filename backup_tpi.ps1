# Script de Backup - TPI Bases de Datos II (Bloque 2)
# Automatiza el respaldo de la base "plataformaCursosDB" mediante mongodump, conectándose remotamente a MongoDB Atlas.


# --- Configuración ---
# Carga las variables del archivo .env
Get-Content .env | ForEach-Object {
    if ($_ -match "=") {
        $name, $value = $_ -split "=", 2
        Set-Item -Path "Env:$name" -Value $value
    }
}

# Obtiene la URI desde la variable de entorno
$connectionString = $env:MONGO_URI
$nombreBaseDatos = "plataformaCursosDB"

# Verifica que exista la variable
if (-not $connectionString) {
    Write-Host "No se encontró la variable MONGO_URI en el archivo .env" -ForegroundColor Red
    exit 1
}


# --- Construcción de rutas relativas ---
$carpetaRaiz = ".\resguardos_tpi"

# Subcarpeta con la fecha actual (formato AAAA-MM-DD_HH-mm-ss para evitar colisiones si se corre más de una vez el mismo día)
$fechaActual = Get-Date -Format "yyyy-MM-dd_HH-mm-ss"
$carpetaDestino = Join-Path $carpetaRaiz $fechaActual


# --- Creación de carpetas ---
Write-Host "Creando estructura de carpetas..." -ForegroundColor Cyan

if (-not (Test-Path $carpetaRaiz)) {
    New-Item -ItemType Directory -Path $carpetaRaiz | Out-Null
    Write-Host "Carpeta '$carpetaRaiz' creada." -ForegroundColor Green
}

New-Item -ItemType Directory -Path $carpetaDestino | Out-Null
Write-Host "Subcarpeta de destino: $carpetaDestino" -ForegroundColor Green


# --- Ejecución del backup con mongodump ---
Write-Host "`nConectando a MongoDB Atlas y descargando '$nombreBaseDatos'..." -ForegroundColor Cyan

mongodump --uri="$connectionString" --db="$nombreBaseDatos" --out="$carpetaDestino"


# --- Verificación de resultado ---
if ($LASTEXITCODE -eq 0) {
    Write-Host "`nBackup completado exitosamente." -ForegroundColor Green
    Write-Host "Ubicacion: $carpetaDestino\$nombreBaseDatos" -ForegroundColor Green
} else {
    Write-Host "`nOcurrio un error durante el backup. Revisar conexion o credenciales." -ForegroundColor Red
}

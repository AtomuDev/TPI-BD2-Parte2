# TPI BD2 - Parte 2

Segunda parte del TPI de Bases de Datos II. Conexión a una base MongoDB Atlas propia para gestionar usuarios e inscripciones, más un script de backup automatizado.

Proyecto académico y personal — usa una base de datos privada, por lo que no está pensado para ser clonado ni ejecutado por terceros.

## Tecnologías

- **Node.js** – runtime del proyecto
- **JavaScript** – lógica de conexión y operaciones CRUD
- **MongoDB** (driver oficial de Node) – acceso a la base Atlas
- **PowerShell + mongodump** – script de backup automatizado de la base

## Contenido

- `app.js` – conexión a MongoDB Atlas y operaciones CRUD (crear, listar, actualizar y dar de baja usuarios/inscripciones)
- `backup_tpi.ps1` – automatiza el respaldo de la base con `mongodump`, guardando cada backup en una carpeta con fecha y hora

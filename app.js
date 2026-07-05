import dns from "dns";
import { MongoClient, ObjectId } from "mongodb";
import dotenv from "dotenv";

dns.setServers(["8.8.8.8"]);

dotenv.config();

const uri = process.env.MONGO_URI;

if (!uri) {
    console.error("No se encontró MONGO_URI en el archivo .env");
    process.exit(1);
}

const client = new MongoClient(uri);


// -----------------------------------------------------------------------------
// MAIN
// -----------------------------------------------------------------------------

async function main() {
    console.log("Conectando a MongoDB Atlas...");
    await client.connect();
    console.log("Conexión exitosa a MongoDB Atlas");

    const db = client.db("plataformaCursosDB");
    const inscripciones = db.collection("inscripciones");
    const usuarios = db.collection("usuarios");

    // CREATE
    // await crearUsuario(usuarios, "Usuario prueba TPI", "usuario.prueba.tpi@gmail.com");

    // READ
    await listarUsuarios(usuarios);

    // UPDATE
    // await actualizarAvanceInscripcion(inscripciones, "6a11b8039b93ea815a656407", "6a11b5d39b93ea815a656403", 40);

    // DELETE
    /* await bajaLogicaInscripcion(
        inscripciones,
        "6a11b8039b93ea815a656407",
        "6a11b5d39b93ea815a656403",
        "Baja solicitada por el usuario"
    ); */
}


// -----------------------------------------------------------------------------
// MÉTODOS CRUD
// -----------------------------------------------------------------------------

// Método CREATE para crear un nuevo usuario
async function crearUsuario(usuarios, nombre, correo) {
    const nuevoUsuario = {
        nombre: nombre,
        email: correo,
        fechaRegistro: new Date(),
        activo: true,
        passwordHash: "hashed_password_placeholder",
    };

    const resultado = await usuarios.insertOne(nuevoUsuario);
    console.log(`Usuario creado con el ID: ${resultado.insertedId}`);
}

// Método READ para listar todos los usuarios activos
async function listarUsuarios(usuarios) {
    const usuariosList = await usuarios.find({ activo: true }).toArray();

    console.log("Usuarios activos:");
    usuariosList.forEach((usuario) => {
        console.log(`- ${usuario.nombre} (${usuario.email})`);
    });
}

// Método UPDATE para actualizar el porcentaje de avance de un usuario en un curso
async function actualizarAvanceInscripcion(
    inscripciones,
    usuarioId,
    cursoId,
    nuevoPorcentaje
) {
    const resultado = await inscripciones.updateOne(
        {
            usuarioId: new ObjectId(usuarioId),
            cursoId: new ObjectId(cursoId),
        },
        {
            $set: {
                porcentajeAvance: nuevoPorcentaje,
                estado: "ACTIVA",
            },
        }
    );

    console.log(`UPDATE - Documentos modificados: ${resultado.modifiedCount}`);
}

// Método DELETE para realizar una baja lógica de una inscripción
async function bajaLogicaInscripcion(
    inscripciones,
    usuarioId,
    cursoId,
    motivoBaja
) {
    const resultado = await inscripciones.updateOne(
        {
            usuarioId: new ObjectId(usuarioId),
            cursoId: new ObjectId(cursoId),
        },
        {
            $set: {
                activo: false,
                estado: "CANCELADA",
                fechaBaja: new Date(),
                motivoBaja: motivoBaja,
            },
        }
    );

    if (resultado.modifiedCount === 1) {
        console.log("DELETE lógico - Inscripción dada de baja correctamente.");
    } else {
        console.log("DELETE lógico - No se encontró la inscripción o no hubo cambios.");
    }
}


// -----------------------------------------------------------------------------
// EJECUCIÓN
// -----------------------------------------------------------------------------

try {
    await main();
} catch (error) {
    console.error("Error al conectar a MongoDB Atlas:", error);
} finally {
    await client.close();
}

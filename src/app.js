import { createClient } from "https://cdn.jsdelivr.net/npm/@supabase/supabase-js/+esm";

// ===============================
// SUPABASE
// ===============================
const supabaseUrl = "https://dokcyxtiixeyokjgxclf.supabase.co";
const supabaseKey = "sb_publishable_RQfxarp7VQtEIgzn1lNuxw_oqyoo88X";
const supabase = createClient(supabaseUrl, supabaseKey);

// ===============================
// DOM
// ===============================
const inputImagen = document.getElementById("imageInput");
const btnPublicar = document.getElementById("btn-publicar");
const contenedor = document.querySelector(".preview-imagen");

// ===============================
// CREAR TARJETA
// ===============================
function crearTarjeta(obj) {
  const tarjeta = document.createElement("div");
  tarjeta.classList.add("tarjeta-objeto");

  tarjeta.innerHTML = `
    <img src="${obj.image_url}" alt="objeto">
    <h3>${obj.titulo}</h3>
    <p>${obj.descripcion}</p>
  `;

  contenedor.appendChild(tarjeta);
}

// ===============================
// CARGAR TODAS LAS IMÁGENES
// ===============================
async function cargarImagenes() {
  contenedor.innerHTML = ""; // 🔴 CLAVE

  const { data, error } = await supabase
    .from("objetosPerdidos")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) {
    console.error(error);
    return;
  }

  data.forEach(crearTarjeta);
}

cargarImagenes();

// ===============================
// SUBIR IMAGEN
// ===============================
btnPublicar.addEventListener("click", async () => {
  const file = inputImagen.files[0];
  if (!file) return alert("Selecciona una imagen");

  const fileName = `${Date.now()}_${file.name}`;

  // 1️⃣ SUBIR A STORAGE
  const { error: uploadError } = await supabase.storage
    .from("objetosPerdidos")
    .upload(fileName, file);

  if (uploadError) {
    console.error(uploadError);
    return alert("Error subiendo imagen");
  }

  // 2️⃣ URL PUBLICA
  const { data } = supabase.storage
    .from("objetosPerdidos")
    .getPublicUrl(fileName);

  // 3️⃣ GUARDAR EN DB
  const { error: dbError } = await supabase
    .from("objetosPerdidos")
    .insert({
      titulo: document.getElementById("titulo").value,
      descripcion: "Imagen de objeto perdido",
      image_url: data.publicUrl
    });

  if (dbError) {
    console.error(dbError);
    return alert("Error en la base de datos");
  }

  // 4️⃣ RECARGAR LISTA
  await cargarImagenes();

  alert("Publicado correctamente ✅");
});

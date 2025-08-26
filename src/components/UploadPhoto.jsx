// src/components/UploadPhoto.jsx
import { useEffect, useState } from "react";
import { authFetch, endpoints } from "../api";
import { useNavigate } from "react-router-dom";

export default function UploadPhoto() {
  const [profile, setProfile] = useState(null);
  const [url, setUrl] = useState("");
  const [file, setFile] = useState(null);
  const [preview, setPreview] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    (async () => {
      try {
        const res = await authFetch(endpoints.perfil, { method: "GET" });
        if (!res.ok) throw new Error("No fue posible cargar perfil");
        const json = await res.json();
        setProfile(json);
        setPreview(json?.foto || "");
        setUrl(json?.foto || "");
      } catch (err) {
        // si hay error de token, redirige a login
        console.error(err);
      }
    })();
  }, []);

  // convierte archivo a base64
  const fileToBase64 = (file) =>
    new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = (e) => reject(e);
      reader.readAsDataURL(file);
    });

  const handleFileChange = (e) => {
    const f = e.target.files?.[0] || null;
    setFile(f);
    if (f) {
      const objectUrl = URL.createObjectURL(f);
      setPreview(objectUrl);
      setUrl(""); // limpiar URL si sube archivo
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    try {
      let payloadFoto = "";

      if (file) {
        // convertimos a base64 y lo enviamos en JSON (mock guarda string)
        payloadFoto = await fileToBase64(file);
      } else if (url && url.trim() !== "") {
        payloadFoto = url.trim();
      } else {
        throw new Error("Selecciona un archivo o ingresa una URL");
      }

      // enviamos JSON { foto: payloadFoto } con PUT
      const res = await authFetch(endpoints.foto, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ foto: payloadFoto }),
      });

      if (!res.ok) {
        const txt = await res.text().catch(() => "");
        throw new Error(txt || "Error al actualizar la foto");
      }

      // opcional: leer respuesta
      // const data = await res.json();

      // Navegar de vuelta al perfil para forzar recarga del mismo
      navigate("/profile");
    } catch (err) {
      console.error(err);
      setError(err.message || "Error al subir foto");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card max-w-xl mx-auto">
      <h2 className="text-xl font-semibold mb-3">Subir / Cambiar Foto</h2>

      <form onSubmit={handleSubmit} className="grid gap-3">
        <label className="text-sm font-medium">Pegar URL de imagen</label>
        <input
          type="text"
          className="input"
          placeholder="https://i.pravatar.cc/150?img=10"
          value={url}
          onChange={(e) => {
            setUrl(e.target.value);
            setFile(null);
            setPreview(e.target.value);
          }}
        />

        <div className="py-2">— o —</div>

        <label className="text-sm font-medium">Subir archivo (jpeg/png)</label>
        <input type="file" accept="image/*" onChange={handleFileChange} />

        {preview ? (
          <div className="mt-2">
            <p className="text-sm text-gray-600">Previsualización:</p>
            <img src={preview} alt="preview" className="w-32 h-32 object-cover rounded mt-2 border" />
          </div>
        ) : null}

        <div className="flex gap-2 pt-3">
          <button className="btn btn-primary" type="submit" disabled={loading}>
            {loading ? "Guardando..." : "Guardar foto"}
          </button>
          <button className="btn btn-outline" type="button" onClick={() => navigate("/profile")}>Cancelar</button>
        </div>

        {error && <p className="text-red-600 mt-2">{error}</p>}
      </form>
    </div>
  );
}

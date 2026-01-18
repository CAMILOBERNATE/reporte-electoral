import './ElectoralApp.css';
import React, { useState, useRef } from 'react';

export default function ElectoralApp() {
  const [formData, setFormData] = useState({
    departamento: '',
    municipio: '',
    puestoVotacion: '',
    mesa: '',
    nombreReportero: '',
    observaciones: ''
  });

  const [candidatos, setCandidatos] = useState([{ nombre: '', votos: '' }]);
  const [photoPreview, setPhotoPreview] = useState(null);
  const fileInputRef = useRef(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleCandidatoChange = (index, e) => {
    const newCandidatos = [...candidatos];
    newCandidatos[index][e.target.name] = e.target.value;
    setCandidatos(newCandidatos);
  };

  const addCandidato = () => {
    setCandidatos([...candidatos, { nombre: '', votos: '' }]);
  };

  const removeCandidato = (index) => {
    const newCandidatos = candidatos.filter((_, i) => i !== index);
    setCandidatos(newCandidatos);
  };

  const handlePhotoCapture = async (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setPhotoPreview(ev.target.result);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    const params = {
      ...formData,
      fotoBase64: photoPreview,
      candidatos: candidatos.map(c => ({
        nombre: c.nombre,
        votos: c.votos
      }))
    };

    try {
      const response = await fetch("https://script.google.com/macros/s/AKfycbyz-J-l7ZQLi2XO0ZlCvyYlkkFb9H0HH2szBxRZ-Ru_UufpfUe4Zbb6V06Qx6xwSHdTHQ/exec", {
        method: "POST",             
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(params)
      });

      const result = await response.text();
      alert("Respuesta del servidor: " + result);
    } catch (error) {
      alert("Error al enviar: " + error.message);
    }
  };

  return (
    <div className="container">
      <h1>🗳️ Reporte Electoral 2026</h1>

      <select name="departamento" onChange={handleChange} value={formData.departamento}>
        <option value="">Seleccione un departamento</option>
        <option value="Amazonas">Amazonas</option>
        <option value="Antioquia">Antioquia</option>
        <option value="Arauca">Arauca</option>
        <option value="Atlántico">Atlántico</option>
        <option value="Bolívar">Bolívar</option>
        <option value="Bogotá D.C">Bogotá D.C</option>
        <option value="Boyacá">Boyacá</option>
        <option value="Caldas">Caldas</option>
        <option value="Caquetá">Caquetá</option>
        <option value="Casanare">Casanare</option>
        <option value="Cauca">Cauca</option>
        <option value="Cesar">Cesar</option>
        <option value="Chocó">Chocó</option>
        <option value="Córdoba">Córdoba</option>
        <option value="Cundinamarca">Cundinamarca</option>
        <option value="Guainía">Guainía</option>
        <option value="Guaviare">Guaviare</option>
        <option value="Huila">Huila</option>
        <option value="La Guajira">La Guajira</option>
        <option value="Magdalena">Magdalena</option>
        <option value="Meta">Meta</option>
        <option value="Nariño">Nariño</option>
        <option value="Norte de Santander">Norte de Santander</option>
        <option value="Putumayo">Putumayo</option>
        <option value="Quindío">Quindío</option>
        <option value="Risaralda">Risaralda</option>
        <option value="San Andrés y Providencia">San Andrés y Providencia</option>
        <option value="Santander">Santander</option>
        <option value="Sucre">Sucre</option>
        <option value="Tolima">Tolima</option>
        <option value="Valle del Cauca">Valle del Cauca</option>
        <option value="Vaupés">Vaupés</option>
        <option value="Vichada">Vichada</option>
      </select>

      <input name="municipio" placeholder="Municipio" onChange={handleChange} />
      <input name="puestoVotacion" placeholder="Puesto de Votación" onChange={handleChange} />
      <input name="mesa" placeholder="Mesa" onChange={handleChange} />
      <input name="nombreReportero" placeholder="Nombre del Reportero" onChange={handleChange} />
      <textarea name="observaciones" placeholder="Observaciones" onChange={handleChange} />

      <h3>📊 Votos por Candidato</h3>
      {candidatos.map((c, index) => (
        <div key={index}>
          <input
            name="nombre"
            placeholder="Nombre del candidato"
            value={c.nombre}
            onChange={(e) => handleCandidatoChange(index, e)}
          />
          <input
            name="votos"
            type="number"
            placeholder="Votos"
            value={c.votos}
            onChange={(e) => handleCandidatoChange(index, e)}
          />
          <button type="button" onClick={() => removeCandidato(index)}>Eliminar</button>
        </div>
      ))}
      <button type="button" onClick={addCandidato}>➕ Agregar candidato</button>

      <h3>📷 Foto del Acta</h3>
      <input
        type="file"
        ref={fileInputRef}
        onChange={handlePhotoCapture}
        accept="image/*"
        capture="environment"
      />
      {photoPreview && <img src={photoPreview} alt="Preview" width="200" />}

      <button onClick={handleSubmit}>Enviar Reporte</button>
    </div>
  );
}
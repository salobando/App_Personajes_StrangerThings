import React, { useState, useEffect } from "react";
import "./style.css";

export default function App() {
  const [view, setView] = useState("home");
  const [characters, setCharacters] = useState([]);
  const [selected, setSelected] = useState(null);
  const [order, setOrder] = useState("");

  const cargarPersonajes = () => {
    fetch("http://localhost:8080/api/personajes")
      .then(res => res.json())
      .then(data => setCharacters(data));
  };
  const updateCharacterInState = (updated) => {
    setCharacters(prev =>
      prev.map(c => c.id === updated.id ? updated : c)
    );
  };

  const addCharacter = async (char) => {
    try {
      console.log("Enviando:", char);

      const response = await fetch("http://localhost:8080/api/personajes", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre: char.name,
          identificacion: char.idNum,
          tipo: char.role,
          estado: "Activo",
          imagen: char.image
        })
      });

      console.log("Status:", response.status);

      const nuevo = await response.json();
      console.log("Respuesta:", nuevo);

      setCharacters(prev => [...prev, nuevo]);
      setView("list");

    } catch (error) {
      console.error("ERROR:", error);
    }
  };

  const deleteCharacter = async (id) => {
    await fetch(`http://localhost:8080/api/personajes/${id}`, {
      method: "DELETE"
    });

    setCharacters(characters.filter((c) => c.id !== id));
  };

  useEffect(() => {
    fetch("http://localhost:8080/api/personajes")
      .then(res => res.json())
      .then(data => setCharacters(data))
      .catch(err => console.error(err));
  }, []);
  return (
    <div className="container">
      {/* HEADER */}
      <header className="header">
        <h1 className="title">Stranger Things</h1>

        <nav>
          <button onClick={() => setView("home")} className="navBtn">
            Inicio
          </button>
          <button onClick={() => setView("form")} className="navBtn">
            Crear
          </button>
          <button onClick={() => setView("list")} className="navBtn">
            Personajes
          </button>
        </nav>
      </header>

      {/* CONTENIDO */}
      {view === "home" && <Home />}
      {view === "form" && (
        <Form
          addCharacter={addCharacter}
          selected={selected}
          setSelected={setSelected}
          updateCharacterInState={updateCharacterInState}
          setView={setView}
        />
      )}
      {view === "list" && (
        <List
          characters={characters}
          setSelected={setSelected}
          deleteCharacter={deleteCharacter}
          editCharacter={(c) => {
            setSelected(c);
            setView("form");
          }}

          order={order}
          setOrder={setOrder}
        />
      )}

    </div>
  );
}

/* ================= HOME ================= */
function Home() {
  const images = [
    "/img/Imagen2.jpg",
    "/img/Imagen1.jpg",
    "/img/Imagen3.jpg",
  ];

  const [index, setIndex] = useState(0);

  // Cambia cada 2 segundos
  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((index + 1) % images.length);
    }, 2000);

    return () => clearInterval(interval);
  }, [index]);

  return (
    <div className="center">
      <img src={images[index]} className="hero" />

      <p className="text">
        Explora el mundo de Stranger Things y gestiona tus personajes favoritos.
      </p>
    </div>
  );
}

/* ================= FORM ================= */
function Form({ addCharacter, selected, setSelected, updateCharacterInState, setView }) {
  const [form, setForm] = useState({
    name: "",
    idNum: "",
    image: "",
    role: "",
  });

  //Cargar datos si está editando
  useEffect(() => {
    if (selected) {
      setForm({
        name: selected.nombre || "",
        idNum: selected.identificacion || "",
        image: selected.imagen || "",
        role: selected.tipo || "",
      });
    }
  }, [selected]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (selected) {
      // EDITAR
      await fetch(`http://localhost:8080/api/personajes/${selected.id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          nombre: form.name,
          identificacion: form.idNum,
          tipo: form.role,
          estado: "Activo",
          imagen: form.image
        })
      });

      updateCharacterInState({
        id: selected.id,
        nombre: form.name,
        identificacion: form.idNum,
        tipo: form.role,
        estado: "Activo",
        imagen: form.image
      });

      setSelected(null);
      setView("list");

    } else {
      // CREAR
      await addCharacter(form);
      cargarPersonajes();
    }
  };

  return (
    <div className="formContainer">
      <img src="/img/Imagen6.jpg" alt="" />
      <form onSubmit={handleSubmit} className="form">
        <h2>{selected ? "Editar personaje" : "Crear personaje"}</h2>

        <input placeholder="Nombre" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} required />
        <input placeholder="Identificación" value={form.idNum} onChange={(e) => setForm({ ...form, idNum: e.target.value })} required />
        <input placeholder="URL de imagen (.jpg)" value={form.image} onChange={(e) => setForm({ ...form, image: e.target.value })} />
        <input placeholder="Rol" value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })} />

        <button className="primaryBtn">
          {selected ? "Actualizar" : "Guardar"}
        </button>
      </form>
      <img src="/img/Imagen7.jpg" alt="" />
    </div>
  );
}

/* ================= LIST ================= */
function List({ characters, deleteCharacter, editCharacter, order, setOrder }) {

  //ordenar personajes
  const sortedCharacters = [...characters].sort((a, b) => {
    if (order === "nombre") {
      return a.nombre.localeCompare(b.nombre);
    }

    if (order === "fecha") {
      return new Date(b.createdAt) - new Date(a.createdAt);
    }

    return 0;
  });

  return (
    <div>
      {/*SELECTOR DE ORDEN */}
      <div style={{ marginBottom: "20px", textAlign: "center" }}>
        <div className="divorder">
          <button className="primaryBtn" onClick={() => setOrder("nombre")}>Ordenar por nombre</button>
          <button className="primaryBtn" onClick={() => setOrder("fecha")}>Más recientes</button>
        </div>
      </div>

      {/* GRID */}
      <div className="grid">
        {sortedCharacters.map((c) => (
          <div key={c.id} className="card">

            <img
              src={c.imagen || "https://via.placeholder.com/200"}
              className="cardImg"
            />

            <h3>{c.nombre}</h3>

            <div className="cardButtons">
              <button className="editBtn" onClick={() => editCharacter(c)}>
                Editar
              </button>

              <button className="deleteBtn" onClick={() => deleteCharacter(c.id)}>
                Eliminar
              </button>
            </div>

          </div>
        ))}
      </div>
    </div>
  );
}


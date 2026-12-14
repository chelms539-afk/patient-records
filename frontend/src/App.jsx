
import { useState, useEffect } from "react";
import "./App.css";

const API_URL = "http://localhost:3000/api/patients";

function PatientCard({ name, age, onDelete, onEdit, disabled }) {
  return (
    <div className="patient-card">
      <div>
        <h3>{name}</h3>
        <p>Age: {age}</p>
      </div>

      <div className="patient-actions">
        <button
          className="edit-button"
          onClick={onEdit}
          disabled={disabled}
        >
          Edit
        </button>

        <button
          className="delete-button"
          onClick={onDelete}
          disabled={disabled}
        >
          Delete
        </button>
      </div>
    </div>
  );
}

function App() {
  const [patients, setPatients] = useState([]);
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [search, setSearch] = useState("");
  const [editingId, setEditingId] = useState(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    async function loadPatients() {
      try {
        const response = await fetch(API_URL);

        if (!response.ok) {
          throw new Error("Failed to load patients");
        }

        const data = await response.json();
        setPatients(data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    loadPatients();
  }, []);

  function resetForm() {
    setName("");
    setAge("");
    setEditingId(null);
  }

  async function deletePatient(id) {
    if (!window.confirm("Delete this patient?")) {
      return;
    }

    setError("");
    setSaving(true);

    try {
      const response = await fetch(`${API_URL}/${id}`, {
        method: "DELETE"
      });

      if (!response.ok) {
        throw new Error("Failed to delete patient");
      }

      setPatients(prev =>
        prev.filter(p => p.id !== id)
      );

      if (editingId === id) {
        resetForm();
      }
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  async function addPatient(event) {
    event.preventDefault();
    setError("");

    if (
      !name.trim() ||
      name.trim().length > 100 ||
      age === "" ||
      !Number.isInteger(Number(age)) ||
      Number(age) < 0 ||
      Number(age) > 130
    ) {
      setError("Enter a valid name and age between 0 and 130.");
      return;
    }

    const isEditing = editingId !== null;

    const url = isEditing
      ? `${API_URL}/${editingId}`
      : API_URL;

    setSaving(true);

    try {
      const response = await fetch(url, {
        method: isEditing ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          name: name.trim(),
          age: Number(age)
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.message || "Failed to save patient");
      }

      if (isEditing) {
        setPatients(prev =>
          prev.map(p => p.id === editingId ? data : p)
        );
      } else {
        setPatients(prev => [...prev, data]);
      }

      resetForm();
    } catch (error) {
      setError(error.message);
    } finally {
      setSaving(false);
    }
  }

  function startEditing(patient) {
    setError("");
    setEditingId(patient.id);
    setName(patient.name);
    setAge(String(patient.age));
  }

  const filteredPatients = patients.filter(p =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <main>
      <header>
        <p style={{ color: "#2563eb", fontWeight: 600 }}>
          PATIENT MANAGEMENT PORTAL
        </p>

        <h1>Patient Directory</h1>

        <p className="subtitle">
          Manage and maintain patient information.
        </p>
      </header>

      <div className="patient-card">
        <div>
          <p>Total patients</p>
          <h2>{loading ? "..." : patients.length}</h2>
        </div>
        <p>Registered records</p>
      </div>

      {error && (
        <p className="error-message" role="alert">
          {error}
        </p>
      )}

      <h2>
        {editingId === null ? "Add Patient" : "Edit Patient"}
      </h2>

      <form className="patient-form" onSubmit={addPatient}>
        <input
          type="text"
          placeholder="Patient name"
          aria-label="Patient name"
          value={name}
          maxLength={100}
          disabled={saving}
          onChange={e => setName(e.target.value)}
        />

        <input
          type="number"
          placeholder="Age"
          aria-label="Patient age"
          value={age}
          min="0"
          max="130"
          disabled={saving}
          onChange={e => setAge(e.target.value)}
        />

        <button type="submit" disabled={saving || loading}>
          {saving
            ? "Saving..."
            : editingId === null
              ? "+ Add Patient"
              : "Save Changes"}
        </button>

        {editingId !== null && (
          <button
            type="button"
            className="edit-button"
            onClick={resetForm}
            disabled={saving}
          >
            Cancel
          </button>
        )}
      </form>

      <h2>Patient Records</h2>

      <input
        className="search-input"
        type="text"
        placeholder="Search patients by name..."
        aria-label="Search patients"
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      {loading && <p>Loading patients...</p>}

      {!loading && !error && filteredPatients.length === 0 && (
        <p>No patients found.</p>
      )}

      <div className="patient-list">
        {filteredPatients.map(patient => (
          <PatientCard
            key={patient.id}
            name={patient.name}
            age={patient.age}
            onDelete={() => deletePatient(patient.id)}
            onEdit={() => startEditing(patient)}
            disabled={saving}
          />
        ))}
      </div>

      <footer
        style={{
          marginTop: 40,
          textAlign: "center",
          color: "#94a3b8",
          fontSize: 13
        }}
      >
        Patient Records System · Demonstration Project
      </footer>
    </main>
  );
}

export default App;

import "./App.css";
import Header from "./components/Header";
import LeadCard from "./components/LeadCard";
import Button from "./components/Button";
import { useEffect, useMemo, useState } from "react";

const initialLeads = [
  { id: 1, nome: "Guilherme Manoel", email: "guilheme@email.com", status: "Novo" },
  { id: 2, nome: "Moisés Menezes", email: "moises@email.com", status: "Qualificado" },
];

// ✅ Validador simples de e-mail
function isEmailValid(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());
}

// ✅ Ordem de negócio para status
const STATUS_ORDER = ["Novo", "Em contato", "Qualificado", "Fechado"];
const STATUS_RANK = STATUS_ORDER.reduce((acc, s, i) => {
  acc[s] = i;
  return acc;
}, {});

export default function App() {
  const [leads, setLeads] = useState(() => {
    const saved = localStorage.getItem("mini-crm-leads");
    return saved ? JSON.parse(saved) : initialLeads;
  });

  const [query, setQuery] = useState("");
  const [sortBy, setSortBy] = useState("recent"); // recent | nome-asc | nome-desc | status
  const [statusFilter, setStatusFilter] = useState("Todos"); // Todos | Novo | Em contato | ...
  const [formError, setFormError] = useState("");
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [form, setForm] = useState({ nome: "", email: "", status: "Novo" });
  const [editingId, setEditingId] = useState(null);

  // ✅ Botão só habilita com nome + e-mail válido
  const isValid = form.nome.trim() && isEmailValid(form.email);

  function handleOpenForm() {
    setIsFormOpen(true);
  }

  function handleCloseForm() {
    setIsFormOpen(false);
    setEditingId(null);
    setForm({ nome: "", email: "", status: "Novo" });
    setFormError("");
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    setFormError("");
  }

  function handleSubmit(e) {
    e.preventDefault();
    setFormError("");

    if (!form.nome.trim()) {
      setFormError("Preencha o nome.");
      return;
    }

    if (!form.email.trim()) {
      setFormError("Preencha o e-mail.");
      return;
    }

    if (!isEmailValid(form.email)) {
      setFormError("Digite um e-mail válido.");
      return;
    }

    if (editingId) {
      // ✅ UPDATE
      setLeads((prev) =>
        prev.map((lead) =>
          lead.id === editingId
            ? {
              ...lead,
              nome: form.nome.trim(),
              email: form.email.trim(),
              status: form.status,
            }
            : lead
        )
      );
      handleCloseForm();
      return;
    }

    // ✅ CREATE
    const newLead = {
      id: Date.now(),
      nome: form.nome.trim(),
      email: form.email.trim(),
      status: form.status,
    };

    setLeads((prev) => [newLead, ...prev]);
    handleCloseForm();
  }

  function handleDeleteLead(id) {
    const ok = confirm("Deseja remover este lead?");
    if (!ok) return;
    setLeads((prev) => prev.filter((lead) => lead.id !== id));
  }

  function handleEditLead(lead) {
    setIsFormOpen(true);
    setEditingId(lead.id);
    setForm({ nome: lead.nome, email: lead.email, status: lead.status });
    setFormError("");
  }

  // ✅ Contadores por status (para “dashboard”)
  const statusCounts = useMemo(() => {
    const base = { Todos: leads.length };
    for (const s of STATUS_ORDER) base[s] = 0;

    for (const lead of leads) {
      base[lead.status] = (base[lead.status] ?? 0) + 1;
    }
    return base;
  }, [leads]);

  // ✅ Filtragem: busca + status
  const filteredLeads = useMemo(() => {
    const q = query.trim().toLowerCase();

    return leads.filter((lead) => {
      const matchQuery =
        !q ||
        lead.nome.toLowerCase().includes(q) ||
        lead.email.toLowerCase().includes(q);

      const matchStatus =
        statusFilter === "Todos" ? true : lead.status === statusFilter;

      return matchQuery && matchStatus;
    });
  }, [leads, query, statusFilter]);

  // ✅ Ordenação: sem mutar array (slice().sort)
  const sortedLeads = useMemo(() => {
    const arr = filteredLeads.slice();

    arr.sort((a, b) => {
      if (sortBy === "recent") {
        return b.id - a.id; // mais recente primeiro (id Date.now())
      }

      if (sortBy === "nome-asc") {
        return a.nome.localeCompare(b.nome, "pt-BR");
      }

      if (sortBy === "nome-desc") {
        return b.nome.localeCompare(a.nome, "pt-BR");
      }

      if (sortBy === "status") {
        return (STATUS_RANK[a.status] ?? 999) - (STATUS_RANK[b.status] ?? 999);
      }

      return 0;
    });

    return arr;
  }, [filteredLeads, sortBy]);

  useEffect(() => {
    localStorage.setItem("mini-crm-leads", JSON.stringify(leads));
  }, [leads]);

  return (
    <div className="app">
      <Header title="Mini CRM de Leads" subtitle="React + Vite" />

      <main className="container">
        <div className="toolbar">
          <h2>Leads</h2>

          <Button onClick={handleOpenForm}>Novo lead</Button>

          <button
            type="button"
            className="link"
            onClick={() => {
              const ok = confirm("Limpar todos os leads salvos?");
              if (!ok) return;
              localStorage.removeItem("mini-crm-leads");
              setLeads(initialLeads);
              setQuery("");
              setStatusFilter("Todos");
              setSortBy("recent");
            }}
          >
            Reset
          </button>
        </div>

        {/* ✅ Resumo por status */}
        <div className="statusBar">
          {["Todos", ...STATUS_ORDER].map((s) => (
            <button
              key={s}
              type="button"
              className={`chip ${statusFilter === s ? "chipActive" : ""}`}
              onClick={() => setStatusFilter(s)}
            >
              {s} <span className="chipCount">{statusCounts[s] ?? 0}</span>
            </button>
          ))}
        </div>

        {/* ✅ Controles: busca + ordenação */}
        <div className="controls">
          <input
            className="search"
            placeholder="Buscar por nome ou e-mail..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />

          <select
            className="sortSelect"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
          >
            <option value="recent">Mais recentes</option>
            <option value="nome-asc">Nome (A–Z)</option>
            <option value="nome-desc">Nome (Z–A)</option>
            <option value="status">Status (Novo → Fechado)</option>
          </select>
        </div>


        {sortedLeads.length === 0 ? (
          <div style={{ padding: 16, border: "1px solid #ddd", borderRadius: 12 }}>
            Nenhum lead encontrado.
          </div>
        ) : (
          <div className="grid">
            {sortedLeads.map((lead) => (
              <LeadCard
                key={lead.id}
                lead={lead}
                onDelete={() => handleDeleteLead(lead.id)}
                onEdit={() => handleEditLead(lead)}
              />
            ))}
          </div>

        )}
        {isFormOpen ? (
          <div className="modalOverlay" onMouseDown={handleCloseForm}>
            <div className="modal" onMouseDown={(e) => e.stopPropagation()}>
              <div className="modalHeader">
                <h3 className="modalTitle">{editingId ? "Editar lead" : "Novo lead"}</h3>

                <button type="button" className="iconBtn" onClick={handleCloseForm} aria-label="Fechar">
                  ×
                </button>
              </div>

              <form className="form" onSubmit={handleSubmit}>
                <div className="row">
                  <label>
                    Nome
                    <input
                      name="nome"
                      value={form.nome}
                      onChange={handleChange}
                      placeholder="Ex: Maria Souza"
                    />
                  </label>

                  <label>
                    E-mail
                    <input
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="maria@email.com"
                    />

                    {form.email.trim() && !isEmailValid(form.email) ? (
                      <span className="hint">Digite um e-mail válido.</span>
                    ) : null}
                  </label>

                  <label>
                    Status
                    <select name="status" value={form.status} onChange={handleChange}>
                      <option>Novo</option>
                      <option>Em contato</option>
                      <option>Qualificado</option>
                      <option>Fechado</option>
                    </select>
                  </label>
                </div>

                {formError ? <p className="error">{formError}</p> : null}

                <div className="actions">
                  <Button type="submit" disabled={!isValid}>
                    {editingId ? "Atualizar" : "Salvar"}
                  </Button>

                  <button type="button" className="link" onClick={handleCloseForm}>
                    Cancelar
                  </button>
                </div>
              </form>
            </div>
          </div>
        ) : null}
      </main>
    </div>
  );
}
import { useState } from "react";

import {
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
} from "@mui/material";

import { DataGrid } from "@mui/x-data-grid";

import PageHeader from "../components/PageHeader";
import { formateursData } from "../data/mockData";

export default function Formateurs() {
  const [rows, setRows] = useState(formateursData);

  const [search, setSearch] = useState("");

  const [open, setOpen] = useState(false);

  const [nom, setNom] = useState("");
  const [specialite, setSpecialite] = useState("");
  const [direction, setDirection] = useState("");
  const [entreprise, setEntreprise] = useState("");

  const filtered = rows.filter((f) =>
    f.nom.toLowerCase().includes(search.toLowerCase())
  );

  const addFormateur = () => {
    setRows([
      ...rows,
      {
        id: Date.now(),
        nom,
        specialite,
        direction,
        entreprise,
      },
    ]);

    setOpen(false);

    setNom("");
    setSpecialite("");
    setDirection("");
    setEntreprise("");
  };

  const deleteFormateur = (id) => {
    setRows(rows.filter((r) => r.id !== id));
  };

  const columns = [
    { field: "nom", headerName: "Nom", flex: 1 },
    { field: "specialite", headerName: "Spécialité", flex: 1 },
    { field: "direction", headerName: "Direction", flex: 1 },
    { field: "entreprise", headerName: "Entreprise", flex: 1 },

    {
      field: "actions",
      headerName: "Actions",
      flex: 1,
      renderCell: (params) => (
        <Button
          color="error"
          onClick={() => deleteFormateur(params.row.id)}
        >
          Supprimer
        </Button>
      ),
    },
  ];

  return (
    <>
      <PageHeader
        title="Gestion des Formateurs"
        onAdd={() => setOpen(true)}
      />

      <TextField
        label="Rechercher"
        fullWidth
        sx={{ mb: 2 }}
        onChange={(e) => setSearch(e.target.value)}
      />

      <Paper sx={{ height: 500 }}>
        <DataGrid
          rows={filtered}
          columns={columns}
        />
      </Paper>

      <Dialog open={open}>
        <DialogTitle>Ajouter Formateur</DialogTitle>

        <DialogContent>
          <TextField
            label="Nom"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setNom(e.target.value)}
          />

          <TextField
            label="Spécialité"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setSpecialite(e.target.value)}
          />

          <TextField
            label="Direction"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setDirection(e.target.value)}
          />

          <TextField
            label="Entreprise"
            fullWidth
            sx={{ mt: 2 }}
            onChange={(e) => setEntreprise(e.target.value)}
          />
        </DialogContent>

        <DialogActions>
          <Button onClick={() => setOpen(false)}>
            Annuler
          </Button>

          <Button onClick={addFormateur}>
            Ajouter
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
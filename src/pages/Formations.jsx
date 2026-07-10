import { useState } from "react";
import {
  Paper,
  TextField,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Box,
  Typography,
  Chip,
  IconButton,
  Menu,
  MenuItem,
  Card,
  CardContent,
  Grid,
  InputAdornment,
  Rating,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import PageHeader from "../components/PageHeader";
import { formationsData } from "../data/mockData";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import GetAppIcon from "@mui/icons-material/GetApp";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";

export default function Formations() {
  const [rows, setRows] = useState(formationsData);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const [titre, setTitre] = useState("");
  const [debut, setDebut] = useState("");
  const [fin, setFin] = useState("");
  const [salle, setSalle] = useState("");
  const [formateur, setFormateur] = useState("");

  const filtered = rows.filter((f) =>
    f.titre.toLowerCase().includes(search.toLowerCase()) ||
    f.formateur.toLowerCase().includes(search.toLowerCase())
  );

  const handleOpenMenu = (event, rowData) => {
    setSelectedRow(rowData);
    setAnchorEl(event.currentTarget);
  };

  const handleCloseMenu = () => {
    setAnchorEl(null);
  };

  const handleEdit = (rowData) => {
    setEditingId(rowData.id);
    setTitre(rowData.titre);
    setDebut(rowData.debut);
    setFin(rowData.fin);
    setSalle(rowData.salle);
    setFormateur(rowData.formateur);
    setOpen(true);
    handleCloseMenu();
  };

  const handleAddNew = () => {
    setEditingId(null);
    setTitre("");
    setDebut("");
    setFin("");
    setSalle("");
    setFormateur("");
    setOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      setRows(
        rows.map((r) =>
          r.id === editingId
            ? { ...r, titre, debut, fin, salle, formateur }
            : r
        )
      );
    } else {
      setRows([
        ...rows,
        {
          id: Date.now(),
          titre,
          debut,
          fin,
          salle,
          formateur,
        },
      ]);
    }
    setOpen(false);
  };

  const handleDelete = (id) => {
    setRows(rows.filter((r) => r.id !== id));
    handleCloseMenu();
  };

  const columns = [
    { field: "titre", headerName: "Titre", flex: 1.2, minWidth: 150 },
    { field: "debut", headerName: "Date début", flex: 1, minWidth: 120 },
    { field: "fin", headerName: "Date fin", flex: 1, minWidth: 120 },
    { field: "salle", headerName: "Salle", flex: 0.8, minWidth: 100 },
    { field: "formateur", headerName: "Formateur", flex: 1.2, minWidth: 150 },
    {
      field: "actions",
      headerName: "Actions",
      flex: 0.8,
      minWidth: 100,
      sortable: false,
      renderCell: (params) => (
        <Box>
          <IconButton
            size="small"
            onClick={(e) => handleOpenMenu(e, params.row)}
            sx={{ color: "#6b7280" }}
          >
            <MoreVertIcon fontSize="small" />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <>
      <PageHeader title="Gestion des Formations" onAdd={handleAddNew} />

      {/* Stats Cards */}
      <Grid container spacing={2} sx={{ mb: 3 }}>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #3b82f6 0%, #2563eb 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Total</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {rows.length}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #10b981 0%, #059669 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>En cours</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {Math.floor(rows.length * 0.6)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>À venir</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {Math.floor(rows.length * 0.4)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Formateurs</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {new Set(rows.map((r) => r.formateur)).size}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          placeholder="Rechercher une formation..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          size="small"
          fullWidth
          sx={{ maxWidth: 400 }}
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <SearchIcon sx={{ color: "#9ca3af" }} />
              </InputAdornment>
            ),
          }}
        />
        <Button
          startIcon={<FilterListIcon />}
          variant="outlined"
          sx={{ color: "#6b7280", borderColor: "#d1d5db" }}
        >
          Filtres
        </Button>
        <Button
          startIcon={<GetAppIcon />}
          variant="outlined"
          sx={{ color: "#6b7280", borderColor: "#d1d5db" }}
        >
          Export
        </Button>
      </Box>

      {/* Data Grid */}
      <Paper sx={{ height: 500, boxShadow: "0 4px 20px rgba(0,0,0,0.08)" }}>
        <DataGrid
          rows={filtered}
          columns={columns}
          sx={{
            "& .MuiDataGrid-cell:focus": { outline: "none" },
            "& .MuiDataGrid-row:hover": { backgroundColor: "#f3f4f6" },
          }}
        />
      </Paper>

      {/* Context Menu */}
      <Menu
        anchorEl={anchorEl}
        open={Boolean(anchorEl)}
        onClose={handleCloseMenu}
      >
        <MenuItem
          onClick={() => handleEdit(selectedRow)}
          sx={{ display: "flex", gap: 1 }}
        >
          <EditIcon fontSize="small" /> Modifier
        </MenuItem>
        <MenuItem
          onClick={() => handleDelete(selectedRow.id)}
          sx={{ display: "flex", gap: 1, color: "#ef4444" }}
        >
          <DeleteIcon fontSize="small" /> Supprimer
        </MenuItem>
      </Menu>

      {/* Dialog */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle sx={{ fontWeight: 600 }}>
          {editingId ? "Modifier la Formation" : "Ajouter une Formation"}
        </DialogTitle>

        <DialogContent sx={{ pt: 2 }}>
          <TextField
            label="Titre"
            fullWidth
            value={titre}
            onChange={(e) => setTitre(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Date début"
            type="date"
            fullWidth
            value={debut}
            onChange={(e) => setDebut(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Date fin"
            type="date"
            fullWidth
            value={fin}
            onChange={(e) => setFin(e.target.value)}
            InputLabelProps={{ shrink: true }}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Salle"
            fullWidth
            value={salle}
            onChange={(e) => setSalle(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Formateur"
            fullWidth
            value={formateur}
            onChange={(e) => setFormateur(e.target.value)}
          />
        </DialogContent>

        <DialogActions sx={{ p: 2 }}>
          <Button onClick={() => setOpen(false)}>Annuler</Button>
          <Button onClick={handleSave} variant="contained">
            {editingId ? "Modifier" : "Ajouter"}
          </Button>
        </DialogActions>
      </Dialog>
    </>
  );
}
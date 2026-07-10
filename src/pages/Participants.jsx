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
  IconButton,
  Menu,
  MenuItem,
  Card,
  CardContent,
  Grid,
  InputAdornment,
  Chip,
  Typography,
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import PageHeader from "../components/PageHeader";
import { participantsData } from "../data/mockData";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import GetAppIcon from "@mui/icons-material/GetApp";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import VerifiedUserIcon from "@mui/icons-material/VerifiedUser";

export default function Participants() {
  const [rows, setRows] = useState(participantsData);
  const [search, setSearch] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRow, setSelectedRow] = useState(null);

  const [nom, setNom] = useState("");
  const [cin, setCin] = useState("");
  const [telephone, setTelephone] = useState("");
  const [email, setEmail] = useState("");
  const [formation, setFormation] = useState("");

  const filtered = rows.filter(
    (p) =>
      p.nom.toLowerCase().includes(search.toLowerCase()) ||
      p.email.toLowerCase().includes(search.toLowerCase())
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
    setNom(rowData.nom);
    setCin(rowData.cin);
    setTelephone(rowData.telephone);
    setEmail(rowData.email);
    setFormation(rowData.formation);
    setOpen(true);
    handleCloseMenu();
  };

  const handleAddNew = () => {
    setEditingId(null);
    setNom("");
    setCin("");
    setTelephone("");
    setEmail("");
    setFormation("");
    setOpen(true);
  };

  const handleSave = () => {
    if (editingId) {
      setRows(
        rows.map((r) =>
          r.id === editingId
            ? { ...r, nom, cin, telephone, email, formation }
            : r
        )
      );
    } else {
      setRows([
        ...rows,
        {
          id: Date.now(),
          nom,
          cin,
          telephone,
          email,
          formation,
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
    { field: "nom", headerName: "Nom", flex: 1.2, minWidth: 150 },
    { field: "cin", headerName: "CIN", flex: 0.9, minWidth: 110 },
    { field: "telephone", headerName: "Téléphone", flex: 0.9, minWidth: 110 },
    { field: "email", headerName: "Email", flex: 1.2, minWidth: 150 },
    { field: "formation", headerName: "Formation", flex: 1, minWidth: 130 },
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
      <PageHeader title="Gestion des Participants" onAdd={handleAddNew} />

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
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Actifs</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {Math.floor(rows.length * 0.85)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #f59e0b 0%, #d97706 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Nouveaux</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                +{Math.floor(rows.length * 0.15)}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ background: "linear-gradient(135deg, #8b5cf6 0%, #7c3aed 100%)", color: "white" }}>
            <CardContent>
              <Typography sx={{ fontSize: 12, opacity: 0.9 }}>Formations</Typography>
              <Typography sx={{ fontSize: 28, fontWeight: 700 }}>
                {new Set(rows.map((r) => r.formation)).size}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Search and Filters */}
      <Box sx={{ display: "flex", gap: 2, mb: 3, flexWrap: "wrap" }}>
        <TextField
          placeholder="Rechercher un participant..."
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
        <MenuItem sx={{ display: "flex", gap: 1, color: "#10b981" }}>
          <VerifiedUserIcon fontSize="small" /> Certifier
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
          {editingId ? "Modifier le Participant" : "Ajouter un Participant"}
        </DialogTitle>

        <DialogContent sx={{ pt: 2 }}>
          <TextField
            label="Nom"
            fullWidth
            value={nom}
            onChange={(e) => setNom(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="CIN"
            fullWidth
            value={cin}
            onChange={(e) => setCin(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Téléphone"
            fullWidth
            value={telephone}
            onChange={(e) => setTelephone(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Email"
            type="email"
            fullWidth
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            sx={{ mb: 2 }}
          />

          <TextField
            label="Formation"
            fullWidth
            value={formation}
            onChange={(e) => setFormation(e.target.value)}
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

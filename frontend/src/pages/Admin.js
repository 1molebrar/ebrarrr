import React, { useEffect, useMemo, useState } from "react";
import Container from "@mui/material/Container";
import Typography from "@mui/material/Typography";
import Box from "@mui/material/Box";
import Button from "@mui/material/Button";
import Table from "@mui/material/Table";
import TableBody from "@mui/material/TableBody";
import TableCell from "@mui/material/TableCell";
import TableHead from "@mui/material/TableHead";
import TableRow from "@mui/material/TableRow";
import Dialog from "@mui/material/Dialog";
import DialogTitle from "@mui/material/DialogTitle";
import DialogContent from "@mui/material/DialogContent";
import DialogActions from "@mui/material/DialogActions";
import TextField from "@mui/material/TextField";
import Checkbox from "@mui/material/Checkbox";
import FormControlLabel from "@mui/material/FormControlLabel";
import Alert from "@mui/material/Alert";
import CircularProgress from "@mui/material/CircularProgress";
import Tabs from "@mui/material/Tabs";
import Tab from "@mui/material/Tab";
import Paper from "@mui/material/Paper";
import { adminCreateProduct, adminDeleteProduct, adminListProducts, adminUpdateProduct } from "../services/adminProductService";
import { adminAnswerQuestion, adminGetQuestions } from "../services/productQuestionService";
import { resolveImageUrl } from "../config";
import { getErrorMessage } from "../utils/errors";

const emptyForm = { name: "", description: "", price: 0, stockQuantity: 100, category: "1", featured: false, details: "", imageFile: null };

export default function Admin() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [open, setOpen] = useState(false);
  const [editingId, setEditingId] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [tab, setTab] = useState(0);
  const [stockValues, setStockValues] = useState({});
  const [questions, setQuestions] = useState([]);
  const [questionDrafts, setQuestionDrafts] = useState({});
  const [questionsLoading, setQuestionsLoading] = useState(false);

  const title = useMemo(() => (editingId ? "Edit product" : "Add product"), [editingId]);

  const load = async () => {
    setError("");
    setLoading(true);
    try {
      const data = await adminListProducts();
      setProducts(data);
      setStockValues(Object.fromEntries((data || []).map((product) => [product.id, product.stockQuantity ?? 0])));
    } catch (e) {
      setError(getErrorMessage(e, "Failed to load products"));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    load();
  }, []);

  useEffect(() => {
    if (tab !== 2) return;
    setQuestionsLoading(true);
    adminGetQuestions()
      .then((data) => setQuestions(data || []))
      .catch((e) => setError(getErrorMessage(e, "Failed to load customer questions")))
      .finally(() => setQuestionsLoading(false));
  }, [tab]);

  const openAdd = () => {
    setEditingId(null);
    setForm(emptyForm);
    setOpen(true);
  };

  const openEdit = (p) => {
    setEditingId(p.id);
    setForm({
      name: p.name || "",
      description: p.description || "",
      price: p.price ?? 0,
      stockQuantity: p.stockQuantity ?? 0,
      category: p.category || "1",
      featured: Boolean(p.featured),
      details: p.details || "",
      imageFile: null,
    });
    setOpen(true);
  };

  const save = async () => {
    setError("");
    try {
      if (editingId) {
        await adminUpdateProduct(editingId, form);
      } else {
        await adminCreateProduct(form);
      }
      setOpen(false);
      await load();
    } catch (e) {
      setError(getErrorMessage(e, "Save failed"));
    }
  };

  const del = async (id) => {
    if (!window.confirm("Delete this product?") ) return;
    setError("");
    try {
      await adminDeleteProduct(id);
      await load();
    } catch (e) {
      setError(getErrorMessage(e, "Delete failed"));
    }
  };

  if (loading) {
    return (
      <Container sx={{ py: 4, display: "flex", justifyContent: "center" }}>
        <CircularProgress />
      </Container>
    );
  }

  return (
    <Container sx={{ py: 4 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 2 }}>
        <Typography variant="h4">Admin</Typography>
        {tab === 0 && <Button variant="contained" onClick={openAdd}>Add Product</Button>}
      </Box>

      <Tabs value={tab} onChange={(_, value) => setTab(value)} sx={{ mt: 2, mb: 2 }} variant="scrollable" scrollButtons="auto">
        <Tab label="Products" />
        <Tab label="Stock" />
        <Tab label="Customer questions" />
      </Tabs>

      {error && (
        <Alert severity="error" sx={{ mt: 2 }}>
          {String(error)}
        </Alert>
      )}

      {tab === 0 && <Table>
        <TableHead>
          <TableRow>
            <TableCell>Image</TableCell>
            <TableCell>Name</TableCell>
            <TableCell>Price / m²</TableCell>
            <TableCell>Stock</TableCell>
            <TableCell>Category</TableCell>
            <TableCell>Featured</TableCell>
            <TableCell align="right">Actions</TableCell>
          </TableRow>
        </TableHead>
        <TableBody>
          {products.map((p) => (
            <TableRow key={p.id}>
              <TableCell>
                {p.imageUrl ? (
                  <img
                    src={resolveImageUrl(p.imageUrl)}
                    alt={p.name}
                    style={{ height: 48, width: "auto", borderRadius: 6 }}
                  />
                ) : (
                  "-"
                )}
              </TableCell>
              <TableCell>{p.name}</TableCell>
              <TableCell>₺{Number(p.price).toFixed(2)}</TableCell>
              <TableCell>{p.stockQuantity ?? 0}</TableCell>
              <TableCell>{p.category}</TableCell>
              <TableCell>{p.featured ? "Yes" : "No"}</TableCell>
              <TableCell align="right">
                <Button size="small" onClick={() => openEdit(p)}>Edit</Button>
                <Button size="small" color="error" onClick={() => del(p.id)}>Delete</Button>
              </TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>}

      {tab === 1 && <Table>
        <TableHead><TableRow><TableCell>Product</TableCell><TableCell>Current stock</TableCell><TableCell>New quantity</TableCell><TableCell align="right">Action</TableCell></TableRow></TableHead>
        <TableBody>{products.map((p) => <TableRow key={p.id}>
          <TableCell>{p.name}</TableCell><TableCell>{p.stockQuantity ?? 0}</TableCell>
          <TableCell><TextField size="small" type="number" inputProps={{ min: 0, step: 1 }} value={stockValues[p.id] ?? 0} onChange={(e) => setStockValues({ ...stockValues, [p.id]: Math.max(0, Number(e.target.value) || 0) })} /></TableCell>
          <TableCell align="right"><Button size="small" variant="contained" onClick={async () => {
            setError("");
            try { await adminUpdateProduct(p.id, { ...p, stockQuantity: Number(stockValues[p.id] ?? 0) }); await load(); }
            catch (e) { setError(getErrorMessage(e, "Could not update stock")); }
          }}>Save stock</Button></TableCell>
        </TableRow>)}</TableBody>
      </Table>}

      {tab === 2 && (questionsLoading ? <CircularProgress /> : questions.length === 0 ? <Typography color="text.secondary">No customer questions yet.</Typography> :
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>{questions.map((q) => <Paper key={q.id} variant="outlined" sx={{ p: 2, borderRadius: 3 }}>
          <Typography variant="subtitle2">{q.productName} · {q.userName || q.userEmail || "Customer"} · {q.createdAt ? new Date(q.createdAt).toLocaleString() : ""}</Typography>
          <Typography sx={{ my: 1 }}>{q.question}</Typography>
          <TextField fullWidth multiline minRows={2} label="Your answer" value={questionDrafts[q.id] ?? q.answer ?? ""} onChange={(e) => setQuestionDrafts({ ...questionDrafts, [q.id]: e.target.value })} />
          <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 1 }}><Button variant="contained" disabled={!(questionDrafts[q.id] ?? q.answer ?? "").trim()} onClick={async () => {
            setError("");
            try {
              const updated = await adminAnswerQuestion(q.id, questionDrafts[q.id] ?? q.answer);
              setQuestions((current) => current.map((item) => item.id === q.id ? updated : item));
            } catch (e) { setError(getErrorMessage(e, "Could not send answer")); }
          }}>{q.answer ? "Update answer" : "Send answer"}</Button></Box>
        </Paper>)}</Box>
      )}

      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{title}</DialogTitle>
        <DialogContent sx={{ display: "flex", flexDirection: "column", gap: 2, mt: 1 }}>
          <TextField
            label="Name"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
          />
          <TextField
            label="Description"
            value={form.description}
            onChange={(e) => setForm({ ...form, description: e.target.value })}
          />
          <TextField
            label="Details"
            multiline
            minRows={3}
            value={form.details}
            onChange={(e) => setForm({ ...form, details: e.target.value })}
          />
          <TextField
            label="Price per m² (TL)"
            type="number"
            value={form.price}
            onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
          />
          <TextField
            label="Stock quantity"
            type="number"
            value={form.stockQuantity}
            onChange={(e) => setForm({ ...form, stockQuantity: Math.max(0, Number(e.target.value) || 0) })}
            inputProps={{ min: 0, step: 1 }}
          />
          <TextField
            select
            label="Category"
            value={form.category}
            onChange={(e) => setForm({ ...form, category: e.target.value })}
            SelectProps={{ native: true }}
          >
            <option value="1">Tulle</option>
            <option value="2">Roller</option>
            <option value="3">Blackout</option>
            <option value="4">Zebra</option>
            <option value="5">Drapery</option>
            <option value="6">Vertical</option>
            <option value="7">Plisse</option>
          </TextField>
          <FormControlLabel
            control={
              <Checkbox
                checked={Boolean(form.featured)}
                onChange={(e) => setForm({ ...form, featured: e.target.checked })}
              />
            }
            label="Featured"
          />

          <Button variant="outlined" component="label">
            {form.imageFile ? "Image selected" : "Choose image"}
            <input
              type="file"
              hidden
              accept="image/*"
              onChange={(e) => setForm({ ...form, imageFile: e.target.files?.[0] || null })}
            />
          </Button>
        </DialogContent>
        <DialogActions>
          <Button onClick={() => setOpen(false)}>Cancel</Button>
          <Button variant="contained" onClick={save}>Save</Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
}

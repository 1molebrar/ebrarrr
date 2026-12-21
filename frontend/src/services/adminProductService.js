import api from "../api/axios";

export const adminListProducts = async () => {
  const res = await api.get("/admin/products");
  return res.data;
};

export const adminCreateProduct = async (payload) => {
  // payload: {name, description, price, featured, details, imageFile?}
  const form = new FormData();
  form.append("name", payload.name);
  form.append("description", payload.description || "");
  form.append("price", String(payload.price));
  form.append("featured", String(Boolean(payload.featured)));
  form.append("details", payload.details || "");
  form.append("category", payload.category || "1");
  form.append("stockQuantity", String(payload.stockQuantity ?? 100));
  if (payload.imageFile) form.append("image", payload.imageFile);

  const res = await api.post("/admin/products", form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const adminUpdateProduct = async (id, payload) => {
  const form = new FormData();
  form.append("name", payload.name);
  form.append("description", payload.description || "");
  form.append("price", String(payload.price));
  form.append("featured", String(Boolean(payload.featured)));
  form.append("details", payload.details || "");
  form.append("category", payload.category || "1");
  form.append("stockQuantity", String(payload.stockQuantity ?? 0));
  if (payload.imageFile) form.append("image", payload.imageFile);

  const res = await api.put(`/admin/products/${id}`, form, {
    headers: { "Content-Type": "multipart/form-data" },
  });
  return res.data;
};

export const adminDeleteProduct = async (id) => {
  await api.delete(`/admin/products/${id}`);
};

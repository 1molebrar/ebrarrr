import api from "../api/axios";

export const confirmOrder = async (items, shipping) => {
  const res = await api.post("/orders/confirm", {
    currency: "TRY",
    items: items.map((it) => ({
      productId: it.productId || it.id,
      quantity: it.quantity || 1,
      width: it.width,
      height: it.height,
      options: `pleat=${it.pleat || 1}`,
    })),
    phone: shipping?.phone,
    address: shipping?.address,
  });
  return res.data;
};

export const getMyOrders = async () => {
  const res = await api.get("/orders/me");
  return res.data;
};

export const adminGetOrders = async (filters = {}) => {
  const res = await api.get("/admin/orders", { params: filters });
  return res.data;
};

export const adminUpdateOrderStatus = async (orderId, orderStatus) => {
  const res = await api.patch(`/admin/orders/${orderId}/status`, { orderStatus });
  return res.data;
};

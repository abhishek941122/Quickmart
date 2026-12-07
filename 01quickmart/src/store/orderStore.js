import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useOrderStore = create(
  persist(
    (set, get) => ({
      orders: [],

      
      placeOrder: (items, totalAmount, user) => {
        const newOrder = {
          id: "ORD" + Date.now(),
          date: new Date().toLocaleString(),
          items: items.map((item) => ({
            id: item.id,
            name: item.name,
            price: item.price,
            qty: item.qty,
            image: item.image,
          })),
          totalAmount,
          status: "Delivered", 
          userId: user?.id || null,
          userName: user?.name || "Guest",
        };

        set({ orders: [newOrder, ...get().orders] });
        return newOrder;
      },

      
      getUserOrders: (userId) => {
        return get().orders.filter((order) => order.userId === userId);
      },

      
      clearOrders: () => set({ orders: [] }),
    }),
    {
      name: "quickmart-orders",
    }
  )
);
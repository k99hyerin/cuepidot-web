import { create } from "zustand";

const useUIStore = create((set) => ({
  currentView: "intro",

  setView: (view) => {
    return set({
      currentView: view,
    });
  },

  selectedItem: null,

  setSelectedItem: (item) => set({ selectedItem: item }),
}));

export default useUIStore;

"use client";
import { createContext, useCallback, useContext, useState } from "react";
import Modal from "./Modal";
import DetailsModal from "./DetailsModal";
import BookingFormModal from "./BookingFormModal";
import Toast from "./Toast";

const BookingCtx = createContext(null);

export function useBooking() {
  const ctx = useContext(BookingCtx);
  if (!ctx) throw new Error("useBooking must be used inside BookingProvider");
  return ctx;
}

export default function BookingProvider({ children }) {
  // modal: { kind: 'details', data } | { kind: 'booking', config }
  const [modal, setModal] = useState(null);
  const [toast, setToast] = useState(null);
  const [selectedDomain, setSelectedDomain] = useState(null);

  const openDetails = useCallback((data) => setModal({ kind: "details", data }), []);
  const openBooking = useCallback((config) => {
    const text = encodeURIComponent(`Hi LekTech, I want to ${config.title.toLowerCase()}.`);
    window.open(`https://wa.me/918590670823?text=${text}`, '_blank');
  }, []);
  const close = useCallback(() => setModal(null), []);
  const showToast = useCallback((message) => {
    setToast({ message });
    setTimeout(() => setToast(null), 3500);
  }, []);

  return (
    <BookingCtx.Provider
      value={{
        openDetails,
        openBooking,
        close,
        showToast,
        selectedDomain,
        setSelectedDomain,
      }}
    >
      {children}
      <Modal open={!!modal} onClose={close} size={modal?.kind === "booking" ? "xl" : "lg"}>
        {modal?.kind === "details" && <DetailsModal data={modal.data} />}
        {modal?.kind === "booking" && (
          <BookingFormModal
            config={modal.config}
            onSuccess={(msg) => {
              close();
              showToast(msg);
            }}
          />
        )}
      </Modal>
      <Toast toast={toast} />
    </BookingCtx.Provider>
  );
}

// app/doctor-dashboard/api.ts
function delay(ms: number) {
  return new Promise((r) => setTimeout(r, ms));
}

export const getAppointments = async () => {
  await delay(1100);
  // larger list to match screenshot
  return [
    { id: 1, token: "T-105", name: "Arlene McCoy", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "VIP", status: "In Consultation", avatar: "/images/avatars/1.png" },
    { id: 2, token: "T-105", name: "Robert Fox", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "VIP", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 3, token: "T-105", name: "Annette Black", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "New", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 4, token: "T-105", name: "Eleanor Pena", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "New", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 5, token: "T-105", name: "Jane Cooper", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "New", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 6, token: "T-105", name: "Bessie Cooper", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "New", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 7, token: "T-105", name: "Dianne Russell", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "New", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 8, token: "T-105", name: "Savannah Nguyen", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "Follow Up", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 9, token: "T-105", name: "Ralph Edwards", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "Follow Up", status: "Waiting", avatar: "/images/avatars/1.png" },
    { id: 10, token: "T-105", name: "Georgette Strobel", mrn: "MRN-2501", time: "10:30 pm", diagnosis: "Hypertension", type: "Follow Up", status: "Waiting", avatar: "/images/avatars/1.png" }
  ];
};


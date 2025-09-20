import "modern-normalize";
import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import ModalFormPage from "./ModalFormPage";
import ModalProvider from "./features/modal/ModalProvider";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
      <ModalProvider
          config={{
          modalClass: 'popup_wrap',
          bodyOpenClass: 'scroll_lock',
      }}>
          <ModalFormPage />
      </ModalProvider>
  </StrictMode>
);

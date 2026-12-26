import { Toaster } from "react-hot-toast";
import Toast from "../../components/design-system/Toast";

export function ToastProvider({ children }) {
  return (
    <>
      {children}
      <Toaster position="top-right" reverseOrder={false}>
        {(toast) => <Toast toast={toast} />}
      </Toaster>
    </>
  );
}

export default ToastProvider;

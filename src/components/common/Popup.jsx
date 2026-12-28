import NotepadBinding from "./NotepadBinding";
import { useSelector, useDispatch } from "react-redux";
import { getBanner } from "../../redux/notificationSlice";
import { useEffect, useState } from "react";

export default function Popup() {
  const [open, setOpen] = useState(true);
  const dispatch = useDispatch();
  const [previewImage, setPreviewImage] = useState(null);
  const { banner } = useSelector((state) => state.notifications);
  useEffect(() => {
    dispatch(getBanner());
  }, [dispatch]);

  useEffect(() => {
    if (banner) {
      setPreviewImage(`/uploads/banner/${banner}`);
    }
  }, [banner]);

  const handleClosePreview = () => {
    setPreviewImage(null);
  };
  return (
    <>
      {previewImage && (
        <>
          {/* <div className="kx-overlay kx-overlay--notice fixed inset-0 flex items-center justify-center bg-black bg-opacity-70 z-50">
            <div className="relative">
              <img
                src={previewImage}
                alt="Preview"
                className="max-w-full max-h-screen object-contain"
              />
              <button
                onClick={handleClosePreview}
                className="absolute top-2 right-2 text-white text-xl bg-black p-2 rounded-full"
              >
                ×
              </button>
            </div>
          </div> */}
          <div className="kx-overlay kx-overlay--notice fixed inset-0 flex items-center justify-center bg-black/75 backdrop-blur-md z-50 p-4">
            <div className="kx-notepad-host relative nw-glow-border rounded-3xl p-1.5 nw-glass max-w-2xl">
<NotepadBinding />
              <img
                src={previewImage}
                alt="Preview"
                className="max-w-full max-h-[85vh] object-contain rounded-2xl shadow-2xl"
              />
              <button
                onClick={handleClosePreview}
                className="absolute -top-3 -right-3 w-9 h-9 flex items-center justify-center text-sm font-bold rounded-full border border-cyan-400/40 bg-[#0b1324] text-cyan-300 hover:bg-cyan-400 hover:text-[#05070e] transition cursor-pointer shadow-lg"
              >
                ✕
              </button>
            </div>
          </div>
        </>
      )}
    </>
  );
}

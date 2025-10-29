import { useState } from "react";

const OverlayEditor = ({ overlays, onOverlayChange }) => {
  const [overlayId, setOverlayId] = useState(null);
  const [type, setType] = useState("text");
  const [content, setContent] = useState("");
  const [logoUrl, setLogoUrl] = useState(null);
  const [fontSize, setFontSize] = useState("");
  const [width, setWidth] = useState("");
  const [height, setHeight] = useState("");
  const [alignment, setAlignment] = useState("top-left");

  const handleSelectOverlay = (overlay) => {
    setOverlayId(overlay._id);
    setType(overlay.type);
    setContent(overlay.content || "");
    setLogoUrl(overlay.logoUrl || "");
    setWidth(overlay.width || "");
    setHeight(overlay.height || "");
    setFontSize(overlay.fontSize || "");
    setAlignment(overlay.alignment || "top-left");
  };

  const handleSave = async () => {
    const textOverlayData = {
      type,
      content,
      fontSize,
      alignment,
    };

    const logoOverlayData = {
      type,
      logoUrl,
      width,
      height,
      alignment,
    }

    const data = type === "text" ? textOverlayData : logoOverlayData

    try {
      const method = overlayId ? "PUT" : "POST";
      const url = overlayId
        ? `http://127.0.0.1:5000/api/overlays/${overlayId}`
        : "http://127.0.0.1:5000/api/overlays";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json();
      if (res.ok) {
        alert("Overlay saved successfully!");
        if (onOverlayChange) onOverlayChange();
      } else {
        alert("Error saving overlay: " + (result.error || "Unknown"));
      }
    } catch (err) {
      console.error(err);
      alert("Failed to save overlay.");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this overlay?")) return;
    await fetch(`http://127.0.0.1:5000/api/overlays/${id}`, { method: "DELETE" });
    if (onOverlayChange) onOverlayChange();
    alert("Overlay deleted successfully!");
  };

  return (
    <div className="overlay-wrapper">
      <div className="overlay-history">
        <h3>Overlay History</h3>
        {overlays.length === 0 ? (
          <p className="empty-msg">No overlays yet.</p>
        ) : (
          overlays.map((o) => (
            <div
              key={o._id}
              className={`overlay-item ${overlayId === o._id ? "active" : ""}`}
              onClick={() => handleSelectOverlay(o)}
            >
              <p>Text: {o.content === "" ? "Null" : o.content}</p>
              <p>LogoURL: {o.logoUrl === null ? "Null" : "URL"}</p>
              <p>font-size: {o.fontSize === "" ? "Null" : o.fontSize}</p>
              <p>Alignment: {o.alignment}</p>
              <button
                className="delete-btn"
                onClick={(e) => {
                  e.stopPropagation();
                  handleDelete(o._id);
                }}
              >
                Delete
              </button>
            </div>
          ))
        )}
      </div>

      <div className="overlay-editor">
        <h3>Overlay Editor</h3>

        <div className="toggle-buttons">
          <button
            className={type === "text" ? "active" : ""}
            onClick={() => setType("text")}
          >
            Text
          </button>
          <button
            className={type === "logo" ? "active" : ""}
            onClick={() => setType("logo")}
          >
            Logo
          </button>
        </div>

        {type === "text" ? (
          <div className="input-group">
            <label>Text Content:</label>
            <input
              type="text"
              value={content}
              placeholder="Live Now"
              onChange={(e) => setContent(e.target.value)}
            />

            <label>Font Size:</label>
            <input
              type="text"
              value={fontSize}
              placeholder="20px"
              onChange={(e) => setFontSize(e.target.value)}
            />
          </div>
        ) : (
          <div className="input-group">
            <label>Logo URL:</label>
            <input type="text" placeholder="Logo URL" onChange={(e) => setLogoUrl(e.target.value)} value={logoUrl} />

            <div className="dimension-inputs">
              <div>
                <label>Width:</label>
                <input
                  type="text"
                  value={width}
                  placeholder="100px"
                  style={{ width: "150px" }}
                  onChange={(e) => setWidth(e.target.value)}
                />
              </div>
              <div>
                <label>Height:</label>
                <input
                  type="text"
                  value={height}
                  placeholder="100px"
                  style={{ width: "150px" }}
                  onChange={(e) => setHeight(e.target.value)}
                />
              </div>
            </div>
          </div>
        )}

        <div className="alignment-section">
          <label>Alignment:</label>
          <div className="alignment-buttons">
            {["top-left", "top-right", "center", "bottom-left", "bottom-right"].map((pos) => (
              <button
                key={pos}
                className={alignment === pos ? "active" : ""}
                onClick={() => setAlignment(pos)}
              >
                {pos.replace("-", " ")}
              </button>
            ))}
          </div>
        </div>

        <button className="save-btn" onClick={handleSave}>
          {overlayId ? "Update Overlay" : "Save Overlay"}
        </button>
      </div>
    </div>
  );
};

export default OverlayEditor;

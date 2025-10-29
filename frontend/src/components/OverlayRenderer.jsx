const OverlayRenderer = ({ overlays }) => {
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        top: 0,
        right: 0,
        bottom: 0,
        pointerEvents: "none",
      }}
    >
      {overlays.map((o) => {
        const alignStyle = {};
        switch (o.alignment) {
          case "top-left":
            alignStyle.top = "5%";
            alignStyle.left = "5%";
            break;
          case "top-right":
            alignStyle.top = "5%";
            alignStyle.right = "5%";
            break;
          case "bottom-left":
            alignStyle.bottom = "5%";
            alignStyle.left = "5%";
            break;
          case "bottom-right":
            alignStyle.bottom = "5%";
            alignStyle.right = "5%";
            break;
          case "center":
            alignStyle.top = "50%";
            alignStyle.left = "50%";
            alignStyle.transform = "translate(-50%, -50%)";
            break;
        }

        const style = {
          position: "absolute",
          zIndex: o.zIndex || 10,
          ...alignStyle,
        };

        return (
          <div key={o._id} style={style}>
            {o.type === "text" ? (
              <div
                style={{
                  fontSize: o.fontSize || "20px",
                  fontWeight: "bold",
                  color: "#fff",
                  background: "rgba(0,0,0,0.4)",
                  padding: "6px 10px",
                  borderRadius: "5px",
                  textAlign: "center",
                }}
              >
                {o.content}
              </div>
            ) : (
              <img
                src={o.logoUrl}
                alt="overlay"
                style={{
                  width: o.width || "100px",
                  height: o.height || "100px",
                  objectFit: "contain",
                }}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}

export default OverlayRenderer
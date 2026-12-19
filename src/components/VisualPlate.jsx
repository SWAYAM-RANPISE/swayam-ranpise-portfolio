export function VisualPlate({ src, title, label = "VISUAL ARCHIVE", className = "" }) {
  return <div className={`visual-plate ${className}`}>
    {src ? <img src={src} alt={title ? `Storyboard for ${title}` : "Portfolio visual"} loading="lazy" /> :
      <div className="plate-placeholder"><span className="plate-cross">＋</span><span>{label}</span><b>{title || "Original work"}</b><small>FRAME / STUDY / ARCHIVE</small></div>}
    <span className="plate-corner">SR® — FRAME</span>
  </div>;
}

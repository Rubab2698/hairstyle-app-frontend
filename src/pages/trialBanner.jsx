import icon from "../assets/icon.png";
export default function TrialBanner() {
  return (
   <div
  style={{
    backgroundColor: "rgb(107, 6, 6)",
    color: "white",
    textAlign: "center",
    fontSize: "20px",
    fontWeight: "600",
    width: "100%",       // ✅ 100vw → 100%
    height: "40px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
  }}
>
  <img src="/src/assets/Icon.png" alt="icon" className="w-6 h-6" />
  <span>One Month Free Trial</span>  {/* ✅ pre → span */}
  <img src="/src/assets/Icon.png" alt="icon" className="w-6 h-6" />
</div>
  );
}

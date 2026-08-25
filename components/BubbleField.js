/**
 * Site-wide ambient bubble layer.
 * Fixed to the viewport so it sits *behind* every page's content and
 * gently drifts as the user reads — the soft, floating "bubble" effect
 * used throughout the reference site, applied globally instead of once.
 */
export default function BubbleField() {
  return (
    <div
      aria-hidden
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
    >
      <div
        className="bubble anim-float-a anim-pulse"
        style={{
          width: 380,
          height: 380,
          top: "-8%",
          left: "-6%",
          background:
            "radial-gradient(circle, rgba(133,130,242,0.16) 0%, transparent 70%)",
        }}
      />
      <div
        className="bubble anim-float-b"
        style={{
          width: 260,
          height: 260,
          top: "30%",
          right: "-8%",
          background:
            "radial-gradient(circle, rgba(185,183,255,0.16) 0%, transparent 70%)",
        }}
      />
      <div
        className="bubble anim-float-c anim-pulse"
        style={{
          width: 200,
          height: 200,
          bottom: "8%",
          left: "6%",
          background:
            "radial-gradient(circle, rgba(78,70,215,0.1) 0%, transparent 70%)",
          animationDelay: "1.4s",
        }}
      />
      <div
        className="bubble anim-float-a"
        style={{
          width: 150,
          height: 150,
          bottom: "-6%",
          right: "12%",
          background:
            "radial-gradient(circle, rgba(133,130,242,0.14) 0%, transparent 70%)",
          animationDelay: "0.6s",
        }}
      />
      <div
        className="bubble anim-float-b anim-pulse"
        style={{
          width: 110,
          height: 110,
          top: "62%",
          left: "42%",
          background:
            "radial-gradient(circle, rgba(185,183,255,0.12) 0%, transparent 70%)",
          animationDelay: "2s",
        }}
      />
    </div>
  );
}

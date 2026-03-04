export default function Footer() {
  return (
    <footer className="relative py-10 border-t border-white/[0.06] overflow-hidden">
      {/* Subtle glass surface */}
      <div className="absolute inset-0 bg-black/30 backdrop-blur-xl" />
      {/* Top shimmer */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-primary-500/30 to-transparent" />

      <div className="relative z-10 flex flex-col items-center justify-center gap-2 text-center">
        <p className="text-gray-500 text-sm">
          © {new Date().getFullYear()}{' '}
          <span className="text-gradient font-semibold">Aditya Puri</span>
        </p>
      </div>
    </footer>
  );
}

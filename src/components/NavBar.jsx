const NavBar = () => {
  return (
    <nav className="fixed top-0 left-0 z-50 md:p-9 p-3">
      <div className="flex flex-col items-center justify-center cursor-pointer select-none">
        <h1 className="text-[#f1b94d] text-2xl md:text-3xl font-medium tracking-wide leading-none">Mãyasabha</h1>
        <p className="text-[#e2a840] text-[10px] md:text-xs tracking-[0.3em] uppercase mt-1">Studios</p>
      </div>
    </nav>
  );
};

export default NavBar;

function Header() {
  return (
    <header>
      <div className="bg-[black]">
        <div className="container mx-auto flex justify-center items-center gap-7.5 py-5">
          <a className="text-2xl font-bold text-[white]" href="">Home</a>
          <a className="text-2xl font-bold text-[white]" href="">Gallery</a>
          <a className="text-2xl font-bold text-[white]" href="">About</a>
        </div>
      </div>
    </header>
  )
}

export default Header
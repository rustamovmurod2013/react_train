function Footer() {
  return (
    <footer>
      <div className="bg-[black]">
        <div className="container mx-auto flex flex-col">
          <div className="flex justify-between items-center py-[40px]">
            <div>
              <ul className="flex items-center gap-[56px]">
                <li className="text-[16px] font-[400] text-[#FFFFFF]">Discovery</li>
                <li className="text-[16px] font-[400] text-[#FFFFFF]">Planets</li>
                <li className="text-[16px] font-[400] text-[#FFFFFF]">About</li>
              </ul>
            </div>
            <div>
              <img className="w-[148px] h-[32px]" src="/Frame 6454.png" alt="" />
            </div>
          </div>
          <div className="flex justify-between items-center py-[40px]">
            <p className="text-[12px] font-[400] text-[#EFF2F5]">© 2022 Prime Space Travel</p>
            <p className="text-[12px] font-[400] text-[#EFF2F5]">Privacy policy</p>
            <p className="text-[12px] font-[400] text-[#EFF2F5]">Term of service</p>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
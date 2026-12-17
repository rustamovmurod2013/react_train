
import { useContext } from "react";
import { ChangeLangContext } from "../context/context";

function Footer() {
  const { currentLang } = useContext(ChangeLangContext);

  return (
    <footer className="bg-white">
      <div className="container mx-auto">
        <div className="flex justify-between py-[32px]">
          <div className="flex flex-col gap-[160px]">
            <div className="flex gap-3">
              <img src="/Group 2 (1).png" alt="" />
              <h1 className="text-2xl font-bold">{currentLang["Куда пицца"]}</h1>
            </div>
            <p className="text-sm">{currentLang.copyright} {currentLang["Куда пицца"]}</p>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">{currentLang["Куда пицца"]}</li>
              <li className="text-[16px] font-[400]">{currentLang.aboutCompany}</li>
              <li className="text-[16px] font-[400]">{currentLang.userAgreement}</li>
              <li className="text-[16px] font-[400]">{currentLang.guaranteeTerms}</li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">{currentLang.help}</li>
              <li className="text-[16px] font-[400]">{currentLang.restaurant}</li>
              <li className="text-[16px] font-[400]">{currentLang.contacts}</li>
              <li className="text-[16px] font-[400]">{currentLang.support}</li>
              <li className="text-[16px] font-[400]">{currentLang.trackOrder}</li>
            </ul>
          </div>
          <div>
            <ul className="flex flex-col gap-[22px]">
              <li className="text-[20px] font-[600]">{currentLang.contacts}</li>
              <li className="text-[16px] font-[400]">+7 (926) 223-10-11</li>
              <li className="text-[16px] font-[400]">{currentLang.storeAddress}</li>
              <div className="flex gap-[30px]">
                <li className="text-[16px] font-[400]">Facebok</li>
                <li className="text-[16px] font-[400]">Instagram</li>
              </div>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  )
}

export default Footer
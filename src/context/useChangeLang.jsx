import { useState } from "react";
import { lang } from "../translations/lang";
import { ChangeLangContext } from "./context";

function ChangeLanguage({children}) {

    const [language, setLanguage] = useState("ru");

    const currentLang = lang[language]

  return (
    <ChangeLangContext.Provider value={{language, setLanguage, currentLang}}>
      {children}
    </ChangeLangContext.Provider>
  )
}

export default ChangeLanguage
import { useState } from "react";
import InputText from "./InputText";
import InputTextBg from "./InputTextBg";



function App() {
  const [Bg_color,SetBg_color]=useState('')
  const [HexValue,SetHexValue]=useState('')
  const [ChangeWhiteDark,SetChangeWhiteDark]=useState('')
  return (
    <div className="App">
        <InputTextBg
          Bg_Color={Bg_color}
          HexValue={HexValue}
          ChangeWhiteDark={ChangeWhiteDark}

        />
        <InputText
            Bg_color={Bg_color}
            SetBg_color={SetBg_color}
            HexValue={HexValue}
            SetHexValue={SetHexValue}
            ChangeWhiteDark={ChangeWhiteDark}
            SetChangeWhiteDark={SetChangeWhiteDark}
        />
    </div>
  );
}

export default App;

import React from 'react'
import ColorNames from 'colornames'
const InputText = ({Bg_color,SetBg_color,HexValue,SetHexValue,ChangeWhiteDark,SetChangeWhiteDark}) => {
  return (
    <form onSubmit={(e)=>{e.preventDefault(); SetBg_color('') ;SetHexValue('')}} >
        <label htmlFor="inputText">Enter color</label>
        <input 
            type="text" 
            id="inputText"
            autoFocus
            required
            placeholder='Enter color'
            value={Bg_color}
            onChange={(e)=>{SetBg_color(e.target.value);
              SetHexValue(ColorNames(e.target.value))
            }}
        />
        <button 
          type='button'
          onClick={() => SetChangeWhiteDark(!ChangeWhiteDark)}
        >
            Toggle Button
        </button>
    </form>
                 

  )
}

export default InputText

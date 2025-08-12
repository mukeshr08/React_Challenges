import React from 'react'

const InputTextBg = ({Bg_Color,HexValue,ChangeWhiteDark}) => {
  return (
    <div>
        <section 
          className="square"
          style={{background:Bg_Color,
                  color:ChangeWhiteDark?"#000":"#fff"
          }}>
          <p>{Bg_Color?Bg_Color:"Empty value"}</p>
          <p>{HexValue?HexValue:null}</p>
        </section>
        
    </div>
  )
  
}
InputTextBg.defaultProps={
          Bg_Color:"Empty value"
        }

export default InputTextBg

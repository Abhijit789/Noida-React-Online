
function Button({className,btnText,handleClick,...props}) {
    console.log(className);
    console.log(btnText);
    console.log(props);
    
    
    
  return (
    <>
    <button className={className} {...props} onClick={handleClick}>{btnText}</button>
    </>
  )
}

export default Button
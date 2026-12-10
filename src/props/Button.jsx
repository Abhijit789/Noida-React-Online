
function Button({className,btnText,...props}) {
    console.log(className);
    console.log(btnText);
    console.log(props);
    
    
    
  return (
    <>
    <button className={className} {...props}>{btnText}</button>
    </>
  )
}

export default Button
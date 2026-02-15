// import React from 'react';
import { useState} from 'react';
function Button({text, color , size , onClick , disabled}){
  return(
    <button
    onClick={onClick} disabled={disabled} className={`px-6 py-2 rounded-lg font-medium transition-all duration-300 
      ${size === 'small' ? 'text-sm px-2 py-1' : ''}
      ${size === 'large' ? 'text-lg px-8 py-3' : ''}
    
      ${color === 'primary' ? 'bg-blue-500 hover:bg-blue-600 text-white'  : ''}
      ${color === 'secondary' ? 'bg-gray-500 hover:bg-gray-600 text-white'  : ''}
      ${color === 'danger' ? 'bg-red-500 hover:bg-red-600 text-white'  : ''}
    
      ${color === 'success' ? 'bg-green-500 hover:bg-green-600 text-white'  : ''}
      ${disabled  ? 'opacity-50 cursor-not-allowed'  : 'cursor-pointer'}
    
    `}>{text}</button>
  )
}

function BasicProps() {
  const[clickCount, setClickCount] = useState(0)
  return (
    <section className="bg-white dark:bg-gray-800 shadow-lg rounded-xl p-6 border border-gray-200 dark:border-gray-700 transition-all">
      <h2 className="text-black font-bold mb-4">Basic props</h2>
      <p className = "text-black">Lorem ipsum dolor sit amet consectetur adipisicing elit. Porro sunt aliquid cupiditate laudantium vero magni saepe consequatur nihil ex laborum, repellat soluta, quam quas temporibus officia tempore aperiam provident aspernatur commodi quod culpa! Libero!</p>
      <div className="space-y-4">
        <h3>different colors {clickCount}</h3>
        <div className="flex flex-wrap gap-3"> 
          <Button
          text="Primary button"
          color="primary"
          onclick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Secondary button"
          color="secondary"
          onClick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Danger button"
          color="danger"
          onclick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Success button"
          color="success"
          onclick={()=> setClickCount(clickCount + 1)}
          />
        </div>  

      </div>
      
      <div className="space-y-4">
        <h3 className='text-black' >different sizes {clickCount}</h3>
        <div className="flex flex-wrap gap-3"> 
          <Button
          text="Small"
          color="primary" size="small"
          onclick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Medium(default)"
          color="secondary"
          size="large"
          
          onclick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Large"
          color="primary" size="large"
          onclick={()=> setClickCount(clickCount + 1)}
          />
         
        </div>  

      </div>
      <div className="space-y-4">
        <h3>different sizes {clickCount}</h3>
        <div className="flex flex-wrap gap-3"> 
          <Button
          text="Enabled Button"
          color="primary" size="large"
          onclick={()=> setClickCount(clickCount + 1)}
          />
          <Button
          text="Disabled Button"
          color="secondary"
          size="large"
          disabled={true}
          onclick={()=> setClickCount(clickCount + 1)}
          />
         
        </div>  

      </div>
      <div className="mt-6 p-4 bg-blue-50 rounded-lg">
        <p className='text-lg font-medium text-gray-700'>
          click count:{" "}
          <span className="text-blue-600 font-bold">{clickCount}</span>
          

        </p>
      </div>
      
      
    </section>
  )
}

export default BasicProps;

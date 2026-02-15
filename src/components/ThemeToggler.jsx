import {createContext, useState , useContext} from 'react';

// create theme context

const ThemeContext = createContext()

//Theme Provider component
export function ThemeProvider({children}) {
   const[theme, setTheme] = useState('light');

   const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === 'light' ? 'dark' : 'light'))
   }
   const value = {
    theme,
    toggleTheme,
    isDark: theme === 'dark'
   }

   return <ThemeContext.Provider value={value}>{children}</ThemeContext.Provider>
   
}   

// Custom hook to use theme 
export function useTheme(){
  const context = useContext(ThemeContext);
  if(!context){
    throw new Error("useTheme must be used within Themeprovider");
  }
  return context;
}

function ThemeToggleButton(){
  const {theme , toggleTheme , isDark} = useTheme()
  return (
    <button onClick={toggleTheme}
    className={`relative w-16 h-8 rounded-full transition-colors duration-300 ${isDark ? "bg-blue-600" : "bg-gray-300"}`}
    >
      <div 
      className={`
        absolute top-1 left-1 w-6 h-6 rounded-full bg-white transition-transform duration-300 flex items-center justify-center ${isDark ? "transform translate-x-8" : "" }`}>
      
      {isDark ? '🌙' : '🔆'}
      </div>
      </button>
  );
}

function ThemeCard({title, children}){
  const { isDark} = useTheme()
  return(
    <div
    
    className={`${isDark ? 'bg-gray-600 text-white': 'bg-white text-gray-800'}`}>
      <h3>{title}</h3>
      <div>{children}</div>
    </div>
  )
}

export function App(){
  return(
    <ThemeProvider>
      <ThemeToggleButton />
      <ThemeCard title="hello world">
        This is a theme card. The current theme is {isDark ? "dark" : "light"}
      </ThemeCard>
    </ThemeProvider>
  );
}


function ThemeToggler() {
  return (
    <div>
      theme toggler
    </div>
  );
}

export default ThemeToggler;

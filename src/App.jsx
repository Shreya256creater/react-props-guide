import './App.css'
import BasicProps from "./components/BasicProps.jsx"
import ChildrenProps from "./components/ChildrenProps.jsx"
import RefProp from "./components/RefProps.jsx"
import ComplexProps from "./components/ComplexProps.jsx"
import ThemeToggler, { ThemeProvider, useTheme } from "./components/ThemeToggler.jsx"

function Navigation() {
  const isDark = true
  const sections = [

    { id: 'basic', label: 'Basic Props', icon: '📦' },
    { id: 'ref', label: 'ref Props', icon: '🔗' },
    { id: 'children', label: 'Children Props', icon: '😍' },
    { id: 'complex', label: 'Complex Props', icon: '🧩' },
    { id: 'theme', label: 'theme Props', icon: '🎨' }
  ];
  return (
    <>
      <nav className={`sticky top-0 z-50 shadow-md transition-colors ${isDark ? "bg-gray-800" : "bg-white"}`}>
        <div>
          <div>
            {sections.map((section) => (
              <button className={`px-4 py-2 rounded font-medium bg-blue-600 text-white mr-2 mt-2 hover:bg-sky-700`}
                key={section.id}>
                <span className="mr-2">{section.icon}</span>
                {section.label}
              </button>
            ))}
          </div>
        </div>
      </nav>
    </>
  )
}

function AppContent() {
  // const isDark = true;
  const { isDark } = useTheme();
  return (
    <div className={`min-h-screen ${isDark ? "bg-gray-900 " : "bg-white "} `}>
      <Navigation />
      <div className="container mx-auto px-4 py-8">
        <header className="text-center mb-12 transition-colors">
          
          <h1 className={`text-5xl font-extrabold mb-4 tracking-tight ${
    isDark ? "text-white" : "text-gray-700"}`}>React props explained</h1>
          <p className={`text-xl ${isDark ? "text-gray-300" : "text-gray-600"
            }`}> A comprehensive guide to understanding props in React</p>
        </header>
        <div className="space-y-8">
          <div id='basic' className="scroll-mt-200">
            <BasicProps />
          </div>
          <div id='ref' className="scroll-mt-200">
            <RefProp />
          </div>
          <div id='children' className="scroll-mt-200">
            <ChildrenProps />
          </div>
          <div id='complex' className="scroll-mt-200">
            <ComplexProps />
          </div>
          <div id='theme' className="scroll-mt-200">
            <ThemeToggler />
          </div>
        </div>
        <footer className={`text-center mt-12 py-4 border-t transition-colors ${isDark ? "border-gray-700 text-gray-400" : "border-gray-300 text-gray-600"
          }`}>
          &copy; 2024 React Props Guide. All rights reserved.
        </footer>
      </div>
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;

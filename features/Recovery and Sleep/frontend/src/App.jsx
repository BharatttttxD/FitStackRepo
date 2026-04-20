// 1. IMPORT SECTION: This is where we tell React which tools we need.
// We import our custom component 'BreatheExercise' from its specific folder.
import BreatheExercise from './components/StressRelief/BreatheExercise';

// We import the layout CSS that handles the two-column grid and header.
import './App.css';

/**
 * THE APP COMPONENT
 * This is the 'Parent' of your entire website. 
 * Any component placed inside here will be rendered on the screen.
 */
function App() {
  return (
    /* 2. THE LAYOUT WRAPPER: 
       'dashboard-container' (defined in App.css) ensures that everything 
       inside is centered and has the correct background spacing.
    */
    <div className="dashboard-container">
      
      {/* 3. COMPONENT INJECTION: 
          This single line <BreatheExercise /> triggers the entire 
          Stress Relief logic, the sidebar, and the breathing circle.
      */}
      <BreatheExercise />
      
      {/* PROFESSIONAL TIP: 
          As your 'FitStack' project grows, you would simply add more 
          tags here, like <WorkoutPlan /> or <DietTracker />. 
          This is called "Modular Architecture."
      */}
      
    </div>
  );
}

// 4. EXPORT: This makes the App component available for 'main.jsx' 
// to render it into the actual HTML page.
export default App;
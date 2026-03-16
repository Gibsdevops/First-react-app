import { useState } from "react";
import GeneralInfo from "./components/GeneralInfo";
import Education from "./components/Education";
import Experience from "./components/Experience";
import CVDisplay from "./components/CVDisplay";
import "./styles/App.css";

function App() {
  const [generalInfo, setGeneralInfo] = useState({ name: "", email: "", phone: "" });
  const [educationInfo, setEducationInfo] = useState({ school: "", title: "", date: "" });
  const [experienceInfo, setExperienceInfo] = useState({ company: "", position: "", responsibilities: "", from: "", to: "" });

  return (
    <div>
      <h1>My CV Application</h1>
      <GeneralInfo info={generalInfo} setInfo={setGeneralInfo} />
      <Education info={educationInfo} setInfo={setEducationInfo} />
      <Experience info={experienceInfo} setInfo={setExperienceInfo} />
      
      <CVDisplay
        general={generalInfo}
        education={educationInfo}
        experience={experienceInfo}
      />
    </div>
  );
}

export default App;
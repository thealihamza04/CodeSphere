import { Routes, Route, useLocation } from "react-router-dom";
import Frameworks from "./Components/Frameworks";
import ProgrammingLanguages from "./Components/ProgrammingLanguages";
import ProgrammingTimeline from "./Components/ProgrammingTimeline.jsx";
import BusinessTimeline from "./Components/BusinessTimeline.jsx";
import MachineLearningRoadmap from "./Components/MachineLearningRoadmap.jsx";
import AIEngineerRoadmap from "./Components/AIEngineerRoadmap.jsx";
import SoftwareEngineerRoadmap from "./Components/SoftwareEngineerRoadmap.jsx";
import DesignPrinciples from "./Components/DesignPrinciples";
import AnimationsGuide from "./Components/AnimationsGuide";
import MotionDesign from "./Components/MotionDesign";
import EssentialSkills from "./Components/EssentialSkills";
import SystemDesign from "./Components/SystemDesign";
import DesignPatterns from "./Components/DesignPatterns";
import DevOps from "./Components/DevOps";
import CivicSense from "./Components/CivicSense";
import SocialIntelligence from "./Components/SocialIntelligence";
import Footer from "./Components/Footer.jsx";
import DesignStyles from "./Components/DesignStyles";
import { Toaster } from "react-hot-toast";
import ThemeToggle from "./Components/ThemeToggle.jsx";
import ProjectChecklist from "./Components/ProjectChecklist";
import VibeExplorer from "./Components/VibeExplorer.jsx";
import TechStack from "./Components/TechStack.jsx";
import HandleInsults from "./Components/HandleInsults.jsx";
import RAGGuide from "./Components/RAGGuide.jsx";
import UIElements from "./Components/UIElements.jsx";
import ChartTypes from "./Components/ChartTypes.jsx";
import DiagramTypes from "./Components/DiagramTypes.jsx";
import StorageDevices from "./Components/StorageDevices.jsx";
import BusinessSoftware from "./Components/BusinessSoftware.jsx";
import CompanyTypes from "./Components/CompanyTypes.jsx";
import PreconstructionSoftware from "./Components/PreconstructionSoftware.jsx";
import CloudPlatforms from "./Components/CloudPlatforms.jsx";
import NotFound from "./Components/NotFound.jsx";
import SearchCommand from "./Components/common/SearchCommandMenu.jsx";
import CopyPage from "./Components/CopyPage.jsx";

const Layout = () => {
  const location = useLocation();
  const lowerPath = location.pathname.toLowerCase();
  const hideFooter = lowerPath.startsWith("/frameworks");

  return (
    <div className="flex flex-col min-h-screen max-w-full overflow-x-clip">
      <Toaster />
      <ThemeToggle />
      <CopyPage />
      <SearchCommand />
      <main className="flex-1">
        <Routes>
          <Route path='/' element={<ProgrammingLanguages />} />
          <Route path='/frameworks' element={<Frameworks />} />
          <Route path='/frameworks/:langSlug' element={<Frameworks />} />
          <Route path='/TimeLine' element={<ProgrammingTimeline />} />
          <Route path='/business-timeline' element={<BusinessTimeline />} />
          <Route path='/ml-roadmap' element={<MachineLearningRoadmap />} />
          <Route path='/ai-roadmap' element={<AIEngineerRoadmap />} />
          <Route path='/swe-roadmap' element={<SoftwareEngineerRoadmap />} />
          <Route path='/design-principles' element={<DesignPrinciples />} />
          <Route path='/animations-guide' element={<AnimationsGuide />} />
          <Route path='/motion-design' element={<MotionDesign />} />
          <Route path='/developer-essential-skills' element={<EssentialSkills />} />
          <Route path='/system-design' element={<SystemDesign />} />
          <Route path='/design-patterns' element={<DesignPatterns />} />
          <Route path='/devops' element={<DevOps />} />
          <Route path='/civic-sense' element={<CivicSense />} />
          <Route path='/social-intelligence' element={<SocialIntelligence />} />
          <Route path='/design-styles' element={<DesignStyles />} />
          <Route path='/project-checklist' element={<ProjectChecklist />} />
          <Route path='/vibe-explorer' element={<VibeExplorer />} />
          <Route path='/tech-stack' element={<TechStack />} />
          <Route path='/handle-insults' element={<HandleInsults />} />
          <Route path='/rag' element={<RAGGuide />} />
          <Route path='/ui-elements' element={<UIElements />} />
          <Route path='/charts' element={<ChartTypes />} />
          <Route path='/diagrams' element={<DiagramTypes />} />
          <Route path='/storage' element={<StorageDevices />} />
          <Route path='/business-software' element={<BusinessSoftware />} />
          <Route path='/company-types' element={<CompanyTypes />} />
          <Route path='/preconstruction-software' element={<PreconstructionSoftware />} />
          <Route path='/cloud-platforms' element={<CloudPlatforms />} />
          <Route path='*' element={<NotFound />} />
        </Routes>
      </main>
      {!hideFooter && <Footer />}
    </div>
  );
};

const AppRoutes = () => {
  return <Layout />;
};

export default AppRoutes;

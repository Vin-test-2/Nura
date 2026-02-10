
import React, { useEffect } from 'react';
import { HashRouter as Router, Routes, Route, useNavigate, useLocation } from 'react-router-dom';
import Landing from './pages/Landing';
import Start from './pages/Start';
import Login from './pages/Login';
import RestoreSuccess from './pages/RestoreSuccess';
import Dashboard from './pages/Dashboard';
import ProtocolLibrary from './pages/ProtocolLibrary';
import ProtocolDetail from './pages/ProtocolDetail';
import DailyCheckIn from './pages/DailyCheckIn';
import WeeklyReflection from './pages/WeeklyReflection'; 
import AdminDiagnostics from './pages/AdminDiagnostics'; 
import AdminLifeRhythm from './pages/AdminLifeRhythm'; 
import AdminSimulation from './pages/AdminSimulation'; 
import AdminSafety from './pages/AdminSafety'; 
import AdminLifeModel from './pages/AdminLifeModel'; 
import AdminTrajectory from './pages/AdminTrajectory'; 
import AdminSystemEvolution from './pages/AdminSystemEvolution'; 
import AdminSystemAudit from './pages/AdminSystemAudit'; 
import LearningLibrary from './pages/LearningLibrary';
import LearningTopic from './pages/LearningTopic';
import LearningArticle from './pages/LearningArticle';
import Settings from './pages/Settings';
import Onboarding from './pages/Onboarding';
import Diagnostic from './pages/onboarding/Diagnostic';
import DashboardGeneration from './pages/onboarding/DashboardGeneration';
// Calibration Steps (Step 2)
import SleepCalibration from './pages/onboarding/calibration/SleepCalibration';
import EnergyCalibration from './pages/onboarding/calibration/EnergyCalibration';
import FatLossCalibration from './pages/onboarding/calibration/FatLossCalibration';
import MuscleCalibration from './pages/onboarding/calibration/MuscleCalibration';
import StressCalibration from './pages/onboarding/calibration/StressCalibration';
import LongevityCalibration from './pages/onboarding/calibration/LongevityCalibration';
// Deep Diagnostic Steps (Steps 3-5)
import { SleepStep3, SleepStep4, SleepStep5 } from './pages/onboarding/steps/SleepSteps';
import { EnergyStep3, EnergyStep4, EnergyStep5 } from './pages/onboarding/steps/EnergySteps';
import { FatLossStep3, FatLossStep4, FatLossStep5 } from './pages/onboarding/steps/FatLossSteps';
import { MuscleStep3, MuscleStep4, MuscleStep5 } from './pages/onboarding/steps/MuscleSteps';
import { StressStep3, StressStep4, StressStep5 } from './pages/onboarding/steps/StressSteps';
import { LongevityStep3, LongevityStep4, LongevityStep5 } from './pages/onboarding/steps/LongevitySteps';

import { useApp } from './context/AppContext';

const RouteLogic: React.FC = () => {
    const { firstVisitCompleted } = useApp();
    const navigate = useNavigate();
    const location = useLocation();

    useEffect(() => {
        // Landing logic: If firstVisitCompleted is true, automatically redirect to dashboard if trying to access landing
        if (firstVisitCompleted && location.pathname === '/') {
            navigate('/dashboard', { replace: true });
        }
    }, [firstVisitCompleted, location.pathname, navigate]);

    return (
        <Routes>
            <Route path="/" element={<Landing />} />
            <Route path="/start" element={<Start />} />
            <Route path="/login" element={<Login />} />
            <Route path="/restore-success" element={<RestoreSuccess />} />
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/library" element={<ProtocolLibrary />} />
            <Route path="/library/:id" element={<ProtocolDetail />} />
            <Route path="/check-in" element={<DailyCheckIn />} />
            <Route path="/reflection" element={<WeeklyReflection />} /> 
            <Route path="/settings" element={<Settings />} />
            
            {/* Learning Routes */}
            <Route path="/learning" element={<LearningLibrary />} />
            <Route path="/learning/topic/:topicId" element={<LearningTopic />} />
            <Route path="/learning/article/:articleId" element={<LearningArticle />} />

            {/* Admin Routes */}
            <Route path="/admin/diagnostics" element={<AdminDiagnostics />} />
            <Route path="/admin/life-rhythm" element={<AdminLifeRhythm />} />
            <Route path="/admin/simulation" element={<AdminSimulation />} />
            <Route path="/admin/safety" element={<AdminSafety />} />
            <Route path="/admin/life-model" element={<AdminLifeModel />} />
            <Route path="/admin/trajectory-intelligence" element={<AdminTrajectory />} />
            <Route path="/admin/system-evolution" element={<AdminSystemEvolution />} />
            <Route path="/admin/system-audit" element={<AdminSystemAudit />} />
            
            {/* Onboarding Flow Step 1 */}
            <Route path="/onboarding/step1" element={<Onboarding />} />
            <Route path="/onboarding/diagnostic" element={<Diagnostic />} />
            <Route path="/onboarding/generating" element={<DashboardGeneration />} />
            
            {/* Calibration Steps (Step 2) */}
            <Route path="/onboarding/calibrate/sleep" element={<SleepCalibration />} />
            <Route path="/onboarding/calibrate/energy" element={<EnergyCalibration />} />
            <Route path="/onboarding/calibrate/fat-loss" element={<FatLossCalibration />} />
            <Route path="/onboarding/calibrate/muscle" element={<MuscleCalibration />} />
            <Route path="/onboarding/calibrate/stress" element={<StressCalibration />} />
            <Route path="/onboarding/calibrate/longevity" element={<LongevityCalibration />} />

            {/* Deep Diagnostic Steps (Steps 3-5) */}
            {/* Sleep */}
            <Route path="/onboarding/sleep/step3" element={<SleepStep3 />} />
            <Route path="/onboarding/sleep/step4" element={<SleepStep4 />} />
            <Route path="/onboarding/sleep/step5" element={<SleepStep5 />} />
            
            {/* Energy */}
            <Route path="/onboarding/energy/step3" element={<EnergyStep3 />} />
            <Route path="/onboarding/energy/step4" element={<EnergyStep4 />} />
            <Route path="/onboarding/energy/step5" element={<EnergyStep5 />} />

            {/* Fat Loss */}
            <Route path="/onboarding/fat-loss/step3" element={<FatLossStep3 />} />
            <Route path="/onboarding/fat-loss/step4" element={<FatLossStep4 />} />
            <Route path="/onboarding/fat-loss/step5" element={<FatLossStep5 />} />

            {/* Muscle */}
            <Route path="/onboarding/muscle/step3" element={<MuscleStep3 />} />
            <Route path="/onboarding/muscle/step4" element={<MuscleStep4 />} />
            <Route path="/onboarding/muscle/step5" element={<MuscleStep5 />} />

            {/* Stress */}
            <Route path="/onboarding/stress/step3" element={<StressStep3 />} />
            <Route path="/onboarding/stress/step4" element={<StressStep4 />} />
            <Route path="/onboarding/stress/step5" element={<StressStep5 />} />

            {/* Longevity */}
            <Route path="/onboarding/longevity/step3" element={<LongevityStep3 />} />
            <Route path="/onboarding/longevity/step4" element={<LongevityStep4 />} />
            <Route path="/onboarding/longevity/step5" element={<LongevityStep5 />} />

        </Routes>
    );
};

const App: React.FC = () => {
  return (
    <Router>
        <RouteLogic />
    </Router>
  );
};

export default App;

import React, { useState, useRef } from 'react';
import { extractDataFromImage, extractDataFromExcel, createAIWorkoutPlan } from './services/geminiService';
import { Athlete, AppState } from './types';
import { Upload, FileSpreadsheet, Download, Loader2, Users, ChevronLeft, ArrowRight, CheckCircle2, Activity, Sparkles, BrainCircuit } from 'lucide-react';
import { WorkoutTemplate } from './components/WorkoutTemplate';
import * as XLSX from 'xlsx';

const App: React.FC = () => {
  const [appState, setAppState] = useState<AppState>(AppState.UPLOAD);
  const [athletes, setAthletes] = useState<Athlete[]>([]);
  const [selectedAthlete, setSelectedAthlete] = useState<Athlete | null>(null);
  const [workoutProgram, setWorkoutProgram] = useState<any>(null);
  const [loadingMessage, setLoadingMessage] = useState('');
  
  const fileInputRef = useRef<HTMLInputElement>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    setAppState(AppState.ANALYZING);
    setLoadingMessage('Initializing AI Analysis...');

    try {
      const isExcel = file.name.endsWith('.xlsx') || file.name.endsWith('.xls') || file.name.endsWith('.csv') || file.type.includes('sheet') || file.type.includes('excel');

      if (isExcel) {
        setLoadingMessage('Parsing Spreadsheet Data...');
        const arrayBuffer = await file.arrayBuffer();
        const workbook = XLSX.read(arrayBuffer);
        const firstSheetName = workbook.SheetNames[0];
        const worksheet = workbook.Sheets[firstSheetName];
        
        const jsonData = XLSX.utils.sheet_to_json(worksheet);
        
        setLoadingMessage('AI Mapping Columns...');
        const extractedAthletes = await extractDataFromExcel(jsonData as any[]);
        setAthletes(extractedAthletes);
        setAppState(AppState.SELECTION);

      } else {
        setLoadingMessage('Scanning Image Document...');
        const reader = new FileReader();
        reader.onloadend = async () => {
            try {
                const base64Data = (reader.result as string).split(',')[1];
                const extractedAthletes = await extractDataFromImage(base64Data, file.type || 'image/png');
                setAthletes(extractedAthletes);
                setAppState(AppState.SELECTION);
            } catch (error) {
                console.error(error);
                throw error;
            }
        };
        reader.readAsDataURL(file);
      }
    } catch (error) {
      console.error(error);
      alert("Failed to process file. Please try again.");
      setAppState(AppState.UPLOAD);
    }
  };

  const handleSelectAthlete = async (athlete: Athlete) => {
    setSelectedAthlete(athlete);
    setAppState(AppState.ANALYZING); // Reuse analyzing state for "Generating"
    
    // Different messages for this phase
    const phases = [
        "Analyzing Physiology...",
        "Identifying Weak Points...",
        "Structuring Training Split...",
        "Selecting Optimal Exercises...",
        "Generating Video Links..."
    ];

    // Simulate progress updates while API calls
    let phaseIdx = 0;
    const interval = setInterval(() => {
        if (phaseIdx < phases.length) {
            setLoadingMessage(phases[phaseIdx]);
            phaseIdx++;
        }
    }, 800);

    try {
        const program = await createAIWorkoutPlan(athlete);
        clearInterval(interval);
        setWorkoutProgram(program);
        setAppState(AppState.PREVIEW);
    } catch (e) {
        clearInterval(interval);
        console.error(e);
        setAppState(AppState.SELECTION); // Go back on error
        alert("Could not generate plan. Please try again.");
    }
  };

  const handlePrint = () => {
     window.print();
  };

  const reset = () => {
    setAppState(AppState.UPLOAD);
    setAthletes([]);
    setSelectedAthlete(null);
  };

  return (
    <div className="min-h-screen bg-slate-900 flex flex-col font-['Vazirmatn'] relative overflow-x-hidden">
      
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
          <div className="absolute top-[-10%] right-[-10%] w-[500px] h-[500px] bg-emerald-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
          <div className="absolute bottom-[-10%] left-[-10%] w-[500px] h-[500px] bg-blue-600 rounded-full mix-blend-multiply filter blur-[128px] opacity-20 animate-pulse"></div>
      </div>

      {/* Navbar */}
      <nav className="bg-slate-800/80 backdrop-blur-md border-b border-slate-700 p-4 sticky top-0 z-50 no-print">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3">
             <div className="bg-emerald-500 text-slate-900 p-2 rounded-lg shadow-lg shadow-emerald-500/20">
                <Activity className="w-5 h-5" />
             </div>
             <div>
                <h1 className="font-black text-xl text-white tracking-tight">APEX PERFORMANCE</h1>
                <p className="text-[10px] text-emerald-400 font-bold tracking-widest uppercase">AI Training Systems</p>
             </div>
          </div>
          {appState !== AppState.UPLOAD && (
             <button onClick={reset} className="text-xs text-slate-400 hover:text-white transition-colors border border-slate-600 px-3 py-1.5 rounded-full hover:border-emerald-500">
               New Session
             </button>
          )}
        </div>
      </nav>

      <main className="flex-1 flex flex-col items-center justify-start p-6 relative z-10">
        
        {/* STEP 1: UPLOAD */}
        {appState === AppState.UPLOAD && (
          <div className="w-full max-w-2xl mt-16 animate-fade-in">
             <div className="bg-slate-800/50 backdrop-blur-xl rounded-3xl shadow-2xl p-12 text-center border border-slate-700 hover:border-emerald-500/50 transition-all duration-300 group">
                <div className="w-24 h-24 bg-slate-700/50 rounded-full flex items-center justify-center mx-auto mb-8 group-hover:scale-110 transition-transform shadow-inner shadow-black/20">
                  <FileSpreadsheet className="w-10 h-10 text-emerald-400" />
                </div>
                <h2 className="text-3xl font-bold text-white mb-4">Upload Athlete Roster</h2>
                <p className="text-slate-400 mb-10 max-w-md mx-auto leading-relaxed">
                  Drag & drop your Excel sheet or roster image. <br/>
                  <span className="text-emerald-400">Apex AI</span> will parse the data and build custom periodized plans.
                </p>
                
                <input 
                  type="file" 
                  ref={fileInputRef} 
                  onChange={handleFileUpload} 
                  className="hidden" 
                  accept="image/*, .xlsx, .xls, .csv"
                />
                
                <button 
                  onClick={() => fileInputRef.current?.click()}
                  className="bg-emerald-500 hover:bg-emerald-400 text-slate-900 px-10 py-4 rounded-xl font-bold text-lg shadow-lg shadow-emerald-500/20 transition-all flex items-center gap-3 mx-auto transform hover:-translate-y-1"
                >
                  <Upload className="w-5 h-5" />
                  Select Source File
                </button>
             </div>
          </div>
        )}

        {/* STEP 2: ANALYZING / GENERATING */}
        {appState === AppState.ANALYZING && (
          <div className="flex flex-col items-center justify-center h-[60vh] text-center">
             <div className="relative mb-8">
                 <div className="absolute inset-0 bg-emerald-500 blur-xl opacity-20 animate-pulse"></div>
                 <Loader2 className="w-20 h-20 text-emerald-400 animate-spin relative z-10" />
                 <BrainCircuit className="w-8 h-8 text-white absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2" />
             </div>
             <h3 className="text-2xl font-bold text-white mb-2 tracking-tight">{loadingMessage}</h3>
             <p className="text-slate-400 text-sm animate-pulse">Consulting Neural Network...</p>
          </div>
        )}

        {/* STEP 3: SELECTION */}
        {appState === AppState.SELECTION && (
          <div className="w-full max-w-5xl mt-8 animate-fade-in pb-20">
             <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
                <Users className="w-6 h-6 text-emerald-400" />
                Select Athlete
                <span className="text-sm font-normal text-slate-500 ml-auto bg-slate-800 px-3 py-1 rounded-full">
                    {athletes.length} Athletes Found
                </span>
             </h2>
             
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                 {athletes.map((athlete, idx) => (
                   <div key={idx} onClick={() => handleSelectAthlete(athlete)} className="bg-slate-800 hover:bg-slate-700 border border-slate-700 hover:border-emerald-500 transition-all cursor-pointer rounded-xl p-5 group relative overflow-hidden">
                       <div className="absolute top-0 right-0 w-20 h-20 bg-emerald-500/10 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150"></div>
                       
                       <div className="flex justify-between items-start mb-4">
                           <div className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-emerald-500 font-bold text-lg border border-slate-700">
                               {athlete.name.charAt(0)}
                           </div>
                           <Sparkles className="w-4 h-4 text-slate-600 group-hover:text-emerald-400 transition-colors" />
                       </div>
                       
                       <h3 className="font-bold text-white text-lg mb-1">{athlete.name}</h3>
                       <div className="flex flex-wrap gap-2 mb-4">
                           <span className="text-xs bg-slate-900 text-slate-300 px-2 py-1 rounded border border-slate-700">
                               {athlete.age} Years
                           </span>
                           <span className="text-xs bg-slate-900 text-slate-300 px-2 py-1 rounded border border-slate-700">
                               {athlete.gender}
                           </span>
                       </div>
                       
                       <div className="space-y-2">
                           <div className="text-xs text-slate-400">
                               <span className="block text-slate-500 mb-0.5 uppercase text-[10px] font-bold">Goal</span>
                               {athlete.target}
                           </div>
                           {athlete.injuries && (
                               <div className="text-xs text-rose-400">
                                   <span className="block text-slate-500 mb-0.5 uppercase text-[10px] font-bold">Injury</span>
                                   {athlete.injuries}
                               </div>
                           )}
                       </div>

                       <div className="mt-4 pt-4 border-t border-slate-700/50 flex items-center text-emerald-400 text-sm font-bold opacity-0 group-hover:opacity-100 transition-opacity transform translate-y-2 group-hover:translate-y-0">
                           Generate Plan <ArrowRight className="w-4 h-4 ml-2" />
                       </div>
                   </div>
                 ))}
             </div>
          </div>
        )}

        {/* STEP 4: PREVIEW & PRINT */}
        {appState === AppState.PREVIEW && selectedAthlete && workoutProgram && (
           <div className="w-full max-w-[95%] flex flex-col xl:flex-row gap-8 items-start mt-4">
              
              {/* Sidebar Controls */}
              <div className="w-full xl:w-80 bg-slate-800 border border-slate-700 rounded-2xl p-6 sticky top-24 no-print xl:order-1 order-2 shadow-2xl">
                 <h3 className="font-bold text-lg mb-6 text-white flex items-center gap-2">
                    <Activity className="text-emerald-500"/> Control Center
                 </h3>
                 
                 <div className="mb-6 space-y-4">
                   <div className="bg-slate-900/50 p-4 rounded-xl border border-slate-700">
                      <div className="text-xs text-emerald-400 font-bold uppercase tracking-wider mb-2">Active Profile</div>
                      <div className="font-bold text-white text-lg">{selectedAthlete.name}</div>
                      <div className="text-sm text-slate-400 mt-1">{selectedAthlete.target}</div>
                   </div>
                 </div>

                 <button 
                   onClick={handlePrint}
                   className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-900 py-4 rounded-xl font-bold shadow-lg shadow-emerald-500/20 transition-all flex items-center justify-center gap-2 mb-3"
                 >
                   <Download className="w-5 h-5" />
                   Download / Print PDF
                 </button>

                 <button 
                   onClick={() => setAppState(AppState.SELECTION)}
                   className="w-full bg-transparent hover:bg-slate-700 text-slate-300 border border-slate-600 py-3 rounded-xl font-bold transition-all flex items-center justify-center gap-2"
                 >
                   <ChevronLeft className="w-5 h-5" />
                   Back to Roster
                 </button>

                 <div className="mt-8 p-4 bg-emerald-900/20 rounded-lg border border-emerald-900/50 text-xs text-emerald-200/80 leading-5">
                    <div className="font-bold mb-2 flex items-center gap-2 text-emerald-400">
                       <CheckCircle2 className="w-4 h-4"/>
                       Print Instructions
                    </div>
                    Set layout to <strong>Portrait</strong>.<br/>
                    Enable <strong>Background Graphics</strong>.<br/>
                    Set margins to <strong>None</strong> or <strong>Minimum</strong>.
                 </div>
              </div>

              {/* Preview Area */}
              <div className="flex-1 w-full xl:order-2 order-1 overflow-x-auto flex justify-center bg-slate-800/50 p-8 rounded-3xl border border-slate-700/50 backdrop-blur-sm">
                 <div className="transform scale-[0.8] md:scale-100 origin-top">
                    <WorkoutTemplate 
                      ref={pdfRef} 
                      athlete={selectedAthlete} 
                      workoutDays={workoutProgram} 
                    />
                 </div>
              </div>
           </div>
        )}

      </main>
    </div>
  );
};

export default App;
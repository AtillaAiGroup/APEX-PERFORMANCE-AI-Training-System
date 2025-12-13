import React, { forwardRef, useState, useEffect } from 'react';
import { Athlete, DayPlan } from '../types';
import { User, MessageCircle, Phone, Youtube, Instagram, Send, PlayCircle, Activity, HeartPulse, Trophy, Play, Pause, RotateCcw, Zap, Check } from 'lucide-react';

interface WorkoutTemplateProps {
  athlete: Athlete;
  workoutDays: DayPlan[];
}

export const WorkoutTemplate = forwardRef<HTMLDivElement, WorkoutTemplateProps>(({ athlete, workoutDays }, ref) => {
  
  return (
    <div ref={ref} className="w-full bg-white text-gray-800 p-0 shadow-2xl mx-auto max-w-[210mm] min-h-[297mm] relative text-sm font-['Vazirmatn']">
      {/* --- PAGE 1 --- */}
      <div className="w-full flex flex-col p-8 pb-12 border-b-2 border-dashed border-gray-200 print:border-none print:break-after-page">
        
        {/* Header - Modern Brand */}
        <div className="flex justify-between items-center mb-8 border-b-4 border-emerald-500 pb-4">
           <div className="flex items-center gap-3">
             <div className="bg-emerald-600 p-2 rounded-lg text-white">
                <Activity className="w-8 h-8" />
             </div>
             <div className="text-left">
               <h1 className="text-2xl font-black text-slate-800 tracking-tighter uppercase">Apex Performance</h1>
               <p className="text-xs text-emerald-600 font-bold tracking-widest uppercase">AI Training Systems</p>
             </div>
           </div>
           <div className="text-right">
             <div className="text-3xl font-black text-gray-200">#WORKOUT</div>
           </div>
        </div>

        {/* Athlete Card */}
        <div className="bg-slate-50 rounded-xl p-6 border border-slate-100 mb-8 flex flex-col md:flex-row justify-between items-start gap-6">
          <div className="space-y-3 flex-1">
             <div className="flex items-center justify-end gap-2 text-slate-700">
                <span className="text-lg font-bold">{athlete.name}</span>
                <span className="text-gray-400">: نام ورزشکار</span>
                <User className="w-5 h-5 text-emerald-500" />
             </div>
             <div className="flex items-center justify-end gap-2 text-slate-600 text-sm">
                <span>{athlete.target}</span>
                <span className="text-gray-400">: هدف تمرینی</span>
                <Trophy className="w-4 h-4 text-emerald-500" />
             </div>
             {athlete.injuries && (
                 <div className="flex items-center justify-end gap-2 text-rose-500 text-sm font-bold bg-rose-50 p-1 rounded px-2 self-end">
                    <span>{athlete.injuries}</span>
                    <span className="text-rose-400">: ملاحظات پزشکی</span>
                    <HeartPulse className="w-4 h-4" />
                 </div>
             )}
          </div>

          <div className="h-20 w-px bg-gray-200 hidden md:block"></div>

          <div className="space-y-3 text-right text-xs text-gray-500">
             <div className="flex items-center justify-end gap-2 hover:text-emerald-600 transition-colors cursor-pointer">
               <span>ApexSupport_Chat</span>
               <MessageCircle className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-end gap-2">
               <span>{athlete.phone || '021-88888888'}</span>
               <Phone className="w-4 h-4" />
             </div>
             <div className="flex items-center justify-end gap-2">
               <span>Apex_Coach_Bot</span>
               <Send className="w-4 h-4" />
             </div>
          </div>
        </div>

        {/* Visual Guide */}
        <div className="flex justify-between gap-4 mb-8 text-xs font-bold text-emerald-700">
          <div className="flex-1 bg-emerald-50 rounded-lg p-3 text-center border border-emerald-100 flex items-center justify-center gap-2">
            <span>برای مشاهده ویدیو، روی آیکون پخش کلیک کنید</span>
            <PlayCircle className="w-4 h-4" />
          </div>
        </div>

        {/* --- DAY 1 TABLE --- */}
        <WorkoutTable dayData={workoutDays[0]} index={1} />
        
        <div className="mt-auto pt-8 text-center text-xs text-gray-300 print:hidden">
            Page 1 Preview
        </div>
      </div>

       {/* --- PAGE 2 --- */}
      <div className="w-full flex flex-col p-8 pb-12 border-b-2 border-dashed border-gray-200 print:border-none print:break-after-page">
         {workoutDays[1] && <WorkoutTable dayData={workoutDays[1]} index={2} />}
      </div>

       {/* --- PAGE 3 --- */}
       <div className="w-full flex flex-col p-8 pb-12 print:border-none print:break-after-page h-full">
         {workoutDays[2] && <WorkoutTable dayData={workoutDays[2]} index={3} />}

         {/* General Advice Footer */}
         <div className="mt-12 bg-slate-900 text-white p-8 rounded-2xl relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-emerald-500 rounded-full blur-3xl opacity-20 -mr-10 -mt-10"></div>
            
            <h3 className="text-center font-bold text-emerald-400 text-lg mb-4 flex items-center justify-center gap-2">
               <Activity className="w-5 h-5" />
               توصیه های مربی هوشمند
            </h3>
            <p className="text-justify text-sm leading-7 text-gray-300 opacity-90 relative z-10" dir="rtl">
              ۱. گرم کردن (Warm-up) قبل از تمرین به مدت ۱۰ دقیقه الزامی است تا از آسیب دیدگی جلوگیری شود.<br/>
              ۲. تمرکز بر اجرای صحیح حرکات (Form) مهمتر از سنگینی وزنه است.<br/>
              ۳. زمان های استراحت (Rest) را دقیق رعایت کنید؛ برای این منظور از تایمر تعبیه شده استفاده کنید.<br/>
              ۴. نوشیدن آب در حین تمرین فراموش نشود.<br/>
              ۵. در صورت احساس درد غیرعادی، تمرین را متوقف کنید.
            </p>
         </div>
         
         {/* Footer Branding */}
         <div className="mt-8 flex justify-center gap-6 text-gray-400">
             <Youtube className="w-5 h-5 hover:text-red-500 cursor-pointer transition-colors" />
             <Instagram className="w-5 h-5 hover:text-pink-500 cursor-pointer transition-colors" />
             <Activity className="w-5 h-5 hover:text-emerald-500 cursor-pointer transition-colors" />
         </div>
         <div className="text-center mt-2 text-[10px] text-gray-300 uppercase tracking-widest">
             Apex Performance AI • 2025 Series
         </div>
      </div>
    </div>
  );
});

// Table Component
const WorkoutTable = ({ dayData, index }: { dayData: DayPlan, index: number }) => {
  return (
    <div className="w-full mb-8">
      {/* Table Header */}
      <div className="flex items-center justify-between mb-4 px-2">
         <div className="h-px bg-gray-200 flex-1 ml-4"></div>
         <h2 className="text-xl font-black text-slate-800 flex items-center gap-2">
            <span>{dayData.dayTitle}</span>
            <span className="bg-emerald-500 text-white text-xs px-2 py-1 rounded">Day {index}</span>
         </h2>
      </div>
      
      {/* Column Headers - Grid */}
      <div className="grid grid-cols-[80px_1fr_1fr_1fr_1fr_2fr] gap-0 text-center text-xs font-bold text-slate-500 mb-2 border-b-2 border-slate-800 pb-2">
         {/* LTR visual order, but content is RTL oriented conceptually */}
         <div className="text-emerald-600">ویدیو</div>
         <div>هفته ۴</div>
         <div>هفته ۳</div>
         <div>هفته ۲</div>
         <div>هفته ۱</div>
         <div className="text-right pr-4 text-slate-800">نام حرکت و سیستم</div>
      </div>

      {/* Rows */}
      <div className="space-y-2">
        {dayData.exercises.map((ex, idx) => (
          <div key={idx} className={`grid grid-cols-[80px_1fr_1fr_1fr_1fr_2fr] items-center text-center text-xs min-h-[70px] rounded-lg border ${idx % 2 === 0 ? 'bg-white border-gray-100 shadow-sm' : 'bg-slate-50 border-transparent'}`}>
             
             {/* Video Link Column */}
             <div className="flex justify-center border-r border-dashed border-gray-200 h-full items-center">
                 <a 
                   href={ex.videoUrl || '#'} 
                   target="_blank" 
                   rel="noreferrer"
                   className="text-emerald-500 hover:text-emerald-700 hover:scale-110 transition-all"
                   title="مشاهده آموزش ویدیویی"
                 >
                   <PlayCircle className="w-6 h-6" />
                 </a>
             </div>

             {/* Week Columns (Placeholders for user entry) */}
             <CellData exercise={ex} />
             <CellData exercise={ex} />
             <CellData exercise={ex} />
             <CellData exercise={ex} />

             {/* Exercise Name & Details */}
             <div className="flex flex-col items-end justify-center pr-4 py-2 text-right h-full w-full">
               
               {/* Name and Sets Info */}
               <div className="flex flex-col items-end w-full mb-2">
                   <span className="font-bold text-slate-800 text-sm leading-tight mb-1">{ex.name}</span>
                   <span className="text-[10px] text-slate-500 font-mono bg-slate-100 px-2 py-0.5 rounded-full border border-slate-200">
                     {ex.sets}
                   </span>
               </div>
               
               {/* Technique Section */}
               <div className="w-full flex justify-end">
                   {ex.technique ? (
                       <div className="flex items-start gap-1.5 text-right pl-2">
                           <span className="text-[10px] text-amber-700 font-medium bg-amber-50 border border-amber-100 px-2 py-1 rounded leading-relaxed inline-block">
                               {ex.technique}
                           </span>
                           <Zap className="w-3 h-3 text-amber-500 mt-1 flex-shrink-0" />
                       </div>
                   ) : (
                       <div className="flex items-center gap-1.5 opacity-40 grayscale group-hover:grayscale-0 transition-all">
                           <span className="text-[9px] text-slate-400">اجرای نرمال</span>
                           <Check className="w-3 h-3 text-emerald-500" />
                       </div>
                   )}
               </div>

             </div>
          </div>
        ))}
      </div>
    </div>
  );
};

// Countdown Timer
const RestTimer = ({ durationString }: { durationString: string }) => {
    const parseDuration = (str: string) => {
        const match = str.match(/(\d+)/);
        return match ? parseInt(match[0]) : 0;
    };

    const initialTime = parseDuration(durationString);
    const [timeLeft, setTimeLeft] = useState(initialTime);
    const [isActive, setIsActive] = useState(false);

    useEffect(() => {
        let interval: any = null;
        if (isActive && timeLeft > 0) {
            interval = setInterval(() => {
                setTimeLeft((time) => time - 1);
            }, 1000);
        } else if (timeLeft === 0) {
            setIsActive(false);
        }
        return () => clearInterval(interval);
    }, [isActive, timeLeft]);

    const toggleTimer = () => setIsActive(!isActive);
    const resetTimer = () => {
        setIsActive(false);
        setTimeLeft(initialTime);
    };

    if (initialTime === 0) return <span className="text-gray-300">-</span>;

    return (
        <div className="flex flex-col items-center justify-center gap-1">
            <div className={`w-12 py-0.5 rounded text-[10px] font-mono font-bold text-center transition-colors ${isActive ? 'bg-emerald-500 text-white' : 'bg-slate-200 text-slate-600'}`}>
                {timeLeft}s
            </div>
            <div className="flex gap-1 print:hidden opacity-50 hover:opacity-100 transition-opacity">
                <button onClick={toggleTimer} className="p-0.5 hover:bg-emerald-100 rounded text-slate-600">
                    {isActive ? <Pause className="w-3 h-3" /> : <Play className="w-3 h-3" />}
                </button>
                <button onClick={resetTimer} className="p-0.5 hover:bg-slate-200 rounded text-slate-600">
                    <RotateCcw className="w-3 h-3" />
                </button>
            </div>
        </div>
    );
};

const CellData = ({ exercise }: { exercise: any }) => (
  <div className="flex flex-col items-center justify-center h-full border-r border-dashed border-gray-100 last:border-r-0">
    {exercise.rest && exercise.rest !== "None" ? (
        <RestTimer durationString={exercise.rest} />
    ) : <span className="text-gray-300 text-[10px]">-</span>}
  </div>
);

WorkoutTemplate.displayName = 'WorkoutTemplate';
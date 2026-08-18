import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import { 
  GraduationCap, ArrowRight, ArrowLeft, Check, Sparkles, 
  User, BookOpen, Globe, DollarSign, MapPin, ShieldCheck 
} from 'lucide-react';
import { StudentProfile } from '../types';

export const OnboardingWizard: React.FC = () => {
  const { studentProfile, updateStudentProfile, setActiveView, triggerConfetti } = useApp();

  const [step, setStep] = useState(1);
  const totalSteps = 6;

  // Local form state seeded with student profile
  const [formData, setFormData] = useState<Partial<StudentProfile>>({
    fullName: studentProfile.fullName || 'Rahul Sharma',
    email: studentProfile.email || 'rahul.sharma@example.com',
    phone: studentProfile.phone || '+91 98765 43210',
    whatsapp: studentProfile.whatsapp || '+91 98765 43210',
    indianCity: studentProfile.indianCity || 'New Delhi',
    indianState: studentProfile.indianState || 'Delhi',
    dob: studentProfile.dob || '2001-08-14',
    gender: studentProfile.gender || 'Male',

    highestQualification: studentProfile.highestQualification || "Bachelor's Degree (B.Tech)",
    tenthPercentage: studentProfile.tenthPercentage || '92.4%',
    twelfthPercentage: studentProfile.twelfthPercentage || '89.6%',
    bachelorsDegree: studentProfile.bachelorsDegree || 'B.Tech in Computer Science & Engineering',
    bachelorsPercentage: studentProfile.bachelorsPercentage || '8.4 CGPA (approx 79%)',
    graduationYear: studentProfile.graduationYear || '2023',
    backlogs: studentProfile.backlogs || '0',
    gapYears: studentProfile.gapYears || '1 year',
    workExperienceYears: studentProfile.workExperienceYears || '1.5 years',

    englishTest: studentProfile.englishTest || 'IELTS',
    overallScore: studentProfile.overallScore || '7.5',
    readingScore: studentProfile.readingScore || '7.5',
    writingScore: studentProfile.writingScore || '7.0',
    listeningScore: studentProfile.listeningScore || '8.0',
    speakingScore: studentProfile.speakingScore || '7.5',
    testDate: studentProfile.testDate || '2024-11-20',

    studyLevel: studentProfile.studyLevel || 'Postgraduate',
    preferredFields: studentProfile.preferredFields || ['Computer Science', 'Data Science', 'AI'],
    intake: studentProfile.intake || 'September 2025',

    budgetRange: studentProfile.budgetRange || '₹30–40 lakh',
    fundingSource: studentProfile.fundingSource || 'Education loan',

    preferredCities: studentProfile.preferredCities || ['Manchester', 'Leeds', 'Birmingham', 'London'],
  });

  const updateField = (field: keyof StudentProfile, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const togglePreferredField = (field: string) => {
    const current = formData.preferredFields || [];
    if (current.includes(field)) {
      updateField('preferredFields', current.filter(f => f !== field));
    } else {
      updateField('preferredFields', [...current, field]);
    }
  };

  const toggleCity = (city: string) => {
    const current = formData.preferredCities || [];
    if (current.includes(city)) {
      updateField('preferredCities', current.filter(c => c !== city));
    } else {
      updateField('preferredCities', [...current, city]);
    }
  };

  const handleFinish = () => {
    updateStudentProfile(formData);
    triggerConfetti();
    setActiveView('dashboard');
  };

  const studyFieldOptions = [
    'Computer Science', 'Data Science', 'AI & Machine Learning', 
    'Cyber Security', 'Business & Management', 'Finance & Accounting',
    'Business Analytics', 'Engineering (Mechanical/Civil/Aero)',
    'Biotechnology & Healthcare', 'Law & Commercial Law',
    'Architecture & Built Environment', 'Digital Marketing', 
    'Hospitality & Tourism', 'Education & Social Sciences'
  ];

  const cityOptions = [
    'Manchester', 'London', 'Leeds', 'Birmingham', 
    'Edinburgh', 'Bristol', 'Glasgow', 'Coventry', 
    'Sheffield', 'Newcastle', 'Nottingham', 'Cardiff', 'Southampton'
  ];

  return (
    <div className="min-h-screen bg-slate-100 py-10 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
      <div className="bg-white rounded-3xl shadow-xl border border-slate-200 w-full max-w-3xl overflow-hidden animate-in fade-in zoom-in-95 duration-200">
        {/* Top Progress Bar */}
        <div className="bg-slate-900 p-6 text-white">
          <div className="flex items-center justify-between text-xs mb-3">
            <span className="font-bold text-blue-400 uppercase tracking-wider">
              Student Onboarding • Step {step} of {totalSteps}
            </span>
            <span className="text-slate-300 font-semibold">
              {Math.round((step / totalSteps) * 100)}% Completed
            </span>
          </div>
          <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
            <div 
              className="h-full bg-gradient-to-r from-blue-500 to-cyan-400 transition-all duration-300 rounded-full"
              style={{ width: `${(step / totalSteps) * 100}%` }}
            />
          </div>
          <h2 className="text-xl sm:text-2xl font-extrabold text-white mt-4">
            {step === 1 && '1. Personal Information'}
            {step === 2 && '2. Academic Credentials in India'}
            {step === 3 && '3. English Language Proficiency'}
            {step === 4 && '4. UK Study Preferences & Intake'}
            {step === 5 && '5. Estimated Budget & Funding Plan'}
            {step === 6 && '6. Preferred UK Cities & Regions'}
          </h2>
          <p className="text-xs text-slate-300 mt-1">
            {step === 1 && 'Let us personalize your complete student concierge experience.'}
            {step === 2 && 'Accurate scores help us recommend realistic Russell Group & UK universities.'}
            {step === 3 && 'English scores determine visa eligibility and university waiver options.'}
            {step === 4 && 'Tell us what level and fields of study you wish to pursue.'}
            {step === 5 && 'Helps us tailor tuition and living expense estimates in INR and GBP.'}
            {step === 6 && 'Choose the vibrant cities you want to study and live in.'}
          </p>
        </div>

        {/* Step Content */}
        <div className="p-6 sm:p-8 space-y-6">
          {/* STEP 1: Personal Info */}
          {step === 1 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Full Name (As on Passport) *</label>
                  <input
                    type="text"
                    value={formData.fullName || ''}
                    onChange={(e) => updateField('fullName', e.target.value)}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    value={formData.email || ''}
                    onChange={(e) => updateField('email', e.target.value)}
                    placeholder="e.g. rahul@example.com"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Indian City *</label>
                  <input
                    type="text"
                    value={formData.indianCity || ''}
                    onChange={(e) => updateField('indianCity', e.target.value)}
                    placeholder="e.g. Delhi, Mumbai, Bengaluru, Hyderabad"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Indian State *</label>
                  <input
                    type="text"
                    value={formData.indianState || ''}
                    onChange={(e) => updateField('indianState', e.target.value)}
                    placeholder="e.g. Maharashtra, Delhi NCR, Punjab, Karnataka"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">WhatsApp / Phone Number</label>
                  <input
                    type="text"
                    value={formData.whatsapp || ''}
                    onChange={(e) => updateField('whatsapp', e.target.value)}
                    placeholder="+91 98765 43210"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Date of Birth</label>
                  <input
                    type="date"
                    value={formData.dob || ''}
                    onChange={(e) => updateField('dob', e.target.value)}
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 2: Academic Info */}
          {step === 2 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">Highest Academic Qualification *</label>
                <select
                  value={formData.highestQualification || "Bachelor's Degree"}
                  onChange={(e) => updateField('highestQualification', e.target.value)}
                  className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm focus:bg-white"
                >
                  <option>Bachelor's Degree (B.Tech / BE / BSc / BCom / BBA)</option>
                  <option>Master's Degree (MSc / MTech / MBA)</option>
                  <option>12th Standard / High School (Applying for Undergrad)</option>
                  <option>Diploma / Polytechnic</option>
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bachelor's Degree & Stream</label>
                  <input
                    type="text"
                    value={formData.bachelorsDegree || ''}
                    onChange={(e) => updateField('bachelorsDegree', e.target.value)}
                    placeholder="e.g. B.Tech Computer Science"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Bachelor's Percentage / CGPA *</label>
                  <input
                    type="text"
                    value={formData.bachelorsPercentage || ''}
                    onChange={(e) => updateField('bachelorsPercentage', e.target.value)}
                    placeholder="e.g. 8.4 CGPA or 78%"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">10th Score</label>
                  <input
                    type="text"
                    value={formData.tenthPercentage || ''}
                    onChange={(e) => updateField('tenthPercentage', e.target.value)}
                    placeholder="e.g. 92%"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">12th Score</label>
                  <input
                    type="text"
                    value={formData.twelfthPercentage || ''}
                    onChange={(e) => updateField('twelfthPercentage', e.target.value)}
                    placeholder="e.g. 89%"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Graduation Year</label>
                  <input
                    type="text"
                    value={formData.graduationYear || '2023'}
                    onChange={(e) => updateField('graduationYear', e.target.value)}
                    placeholder="e.g. 2023 or 2024"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Backlogs Count</label>
                  <input
                    type="text"
                    value={formData.backlogs || '0'}
                    onChange={(e) => updateField('backlogs', e.target.value)}
                    placeholder="0"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">Work Experience</label>
                  <input
                    type="text"
                    value={formData.workExperienceYears || '1.5 years'}
                    onChange={(e) => updateField('workExperienceYears', e.target.value)}
                    placeholder="e.g. 1.5 years in Software"
                    className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                  />
                </div>
              </div>
            </div>
          )}

          {/* STEP 3: English Test */}
          {step === 3 && (
            <div className="space-y-4 animate-in fade-in duration-150">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">English Test Type</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['IELTS', 'PTE', 'TOEFL', 'Duolingo', 'MOI', 'Not Taken Yet'] as const).map((test) => (
                    <button
                      key={test}
                      type="button"
                      onClick={() => updateField('englishTest', test)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.englishTest === test
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {test}
                    </button>
                  ))}
                </div>
              </div>

              {formData.englishTest !== 'Not Taken Yet' && formData.englishTest !== 'MOI' && (
                <div className="space-y-4 pt-2">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Overall Band / Score *</label>
                      <input
                        type="text"
                        value={formData.overallScore || '7.5'}
                        onChange={(e) => updateField('overallScore', e.target.value)}
                        placeholder="e.g. 7.5 (IELTS) or 72 (PTE)"
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm font-semibold text-blue-600"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">Test Date</label>
                      <input
                        type="date"
                        value={formData.testDate || '2024-11-20'}
                        onChange={(e) => updateField('testDate', e.target.value)}
                        className="w-full px-3.5 py-2.5 bg-slate-50 border border-slate-300 rounded-xl text-sm"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Reading</label>
                      <input
                        type="text"
                        value={formData.readingScore || '7.5'}
                        onChange={(e) => updateField('readingScore', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Writing</label>
                      <input
                        type="text"
                        value={formData.writingScore || '7.0'}
                        onChange={(e) => updateField('writingScore', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Listening</label>
                      <input
                        type="text"
                        value={formData.listeningScore || '8.0'}
                        onChange={(e) => updateField('listeningScore', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                    <div>
                      <label className="block text-[11px] font-bold text-slate-600 mb-1">Speaking</label>
                      <input
                        type="text"
                        value={formData.speakingScore || '7.5'}
                        onChange={(e) => updateField('speakingScore', e.target.value)}
                        className="w-full px-3 py-2 bg-slate-50 border border-slate-300 rounded-lg text-xs"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          {/* STEP 4: Preferences */}
          {step === 4 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Study Level in the UK *</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['Postgraduate', 'Undergraduate', 'PhD', 'Foundation'] as const).map((level) => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => updateField('studyLevel', level)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.studyLevel === level
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {level}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Target UK Intake</label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                  {(['September 2025', 'January 2026', 'September 2026', 'January 2027'] as const).map((intake) => (
                    <button
                      key={intake}
                      type="button"
                      onClick={() => updateField('intake', intake)}
                      className={`p-2.5 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.intake === intake
                          ? 'bg-indigo-600 border-indigo-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {intake}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Select Preferred Academic Fields</label>
                <div className="flex flex-wrap gap-2">
                  {studyFieldOptions.map((f) => {
                    const isSelected = (formData.preferredFields || []).includes(f);
                    return (
                      <button
                        key={f}
                        type="button"
                        onClick={() => togglePreferredField(f)}
                        className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition-all ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        {f}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* STEP 5: Budget & Funding */}
          {step === 5 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Approximate Total Budget (Tuition + Living) *</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['Under ₹20 lakh', '₹20–30 lakh', '₹30–40 lakh', '₹40–50 lakh', '₹50 lakh+'] as const).map((b) => (
                    <button
                      key={b}
                      type="button"
                      onClick={() => updateField('budgetRange', b)}
                      className={`p-3.5 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.budgetRange === b
                          ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {b}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Primary Funding Source</label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  {(['Education loan', 'Family funded', 'Savings', 'Scholarship', 'Mixed'] as const).map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => updateField('fundingSource', s)}
                      className={`p-3 rounded-xl border text-xs font-bold transition-all text-center ${
                        formData.fundingSource === s
                          ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                          : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                      }`}
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-xl bg-blue-50 border border-blue-200 text-blue-900 text-xs flex items-center gap-2.5">
                <ShieldCheck className="w-5 h-5 text-blue-600 shrink-0" />
                <span>
                  Nationalized & commercial bank loan sanction letters (SBI, HDFC Credila, Axis) are accepted by UKVI without the 28-day holding requirement.
                </span>
              </div>
            </div>
          )}

          {/* STEP 6: Cities */}
          {step === 6 && (
            <div className="space-y-5 animate-in fade-in duration-150">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-2">Select Preferred UK Cities & Regions</label>
                <p className="text-xs text-slate-500 mb-3">Choose regions you are most excited about living and studying in.</p>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2.5">
                  {cityOptions.map((city) => {
                    const isSelected = (formData.preferredCities || []).includes(city);
                    return (
                      <button
                        key={city}
                        type="button"
                        onClick={() => toggleCity(city)}
                        className={`p-3 rounded-xl border text-xs font-bold transition-all text-left flex items-center justify-between ${
                          isSelected
                            ? 'bg-blue-600 border-blue-600 text-white shadow-xs'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span>{city}</span>
                        {isSelected && <Check className="w-4 h-4 text-white shrink-0" />}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Personalized Profile Generated Preview */}
              <div className="p-5 rounded-2xl bg-gradient-to-r from-blue-900 via-indigo-900 to-slate-900 text-white space-y-2">
                <div className="flex items-center gap-2 text-cyan-300 font-bold text-xs uppercase tracking-wider">
                  <Sparkles className="w-4 h-4" />
                  <span>Personalized Student Profile Ready</span>
                </div>
                <p className="text-sm text-slate-200 leading-relaxed">
                  Based on your profile ({formData.bachelorsPercentage} & {formData.englishTest} {formData.overallScore}), we have matched you with top courses in <strong>{(formData.preferredCities || []).slice(0, 3).join(', ')}</strong> within your <strong>{formData.budgetRange}</strong> budget.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Actions */}
        <div className="p-6 bg-slate-50 border-t border-slate-200 flex items-center justify-between">
          {step > 1 ? (
            <button
              onClick={() => setStep(step - 1)}
              className="px-4 py-2.5 rounded-xl border border-slate-300 hover:bg-slate-200 text-slate-700 font-bold text-xs flex items-center gap-1.5 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back</span>
            </button>
          ) : (
            <div />
          )}

          {step < totalSteps ? (
            <button
              onClick={() => setStep(step + 1)}
              className="px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs flex items-center gap-2 shadow-xs transition-all"
            >
              <span>Next Step</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <button
              onClick={handleFinish}
              className="px-8 py-3 rounded-xl bg-gradient-to-r from-emerald-600 to-teal-600 hover:from-emerald-500 hover:to-teal-500 text-white font-bold text-sm flex items-center gap-2 shadow-md transition-all hover:scale-105"
            >
              <span>Generate My Dashboard</span>
              <Sparkles className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

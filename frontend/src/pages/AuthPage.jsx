import { useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { useApp } from '../context/AppContext';
import logoSvg from '../assets/logo.svg';
import api from '../services/api';

export default function AuthPage() {
  const [searchParams] = useSearchParams();
  const [mode, setMode] = useState(searchParams.get('mode') === 'register' ? 'register' : 'login');
  
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  
  const [error, setError] = useState(''); 
  const [formErrors, setFormErrors] = useState({}); 
  const [touched, setTouched] = useState({}); 

  const { loginUser } = useApp();
  const navigate = useNavigate();

  const validateForm = () => {
    let errors = {};

    if (mode === 'register') {
      if (!fullName.trim()) {
        errors.fullName = "Veuillez entrer votre nom complet (ex: Samuel Eto'o).";
      } else if (fullName.length < 3) {
        errors.fullName = "Votre nom doit contenir au moins 3 caractères.";
      }

      const phoneRegex = /^6[0-9\s]{8,11}$/;
      if (!phone) {
        errors.phone = "Veuillez entrer votre numéro de téléphone.";
      } else if (!phoneRegex.test(phone.replace(/\s/g, '').replace('+237', ''))) {
        errors.phone = "Le numéro doit commencer par 6 et contenir 9 chiffres. Exemple : 6 90 11 22 33.";
      }

      if (!password) {
        errors.password = "Veuillez créer un mot de passe.";
      } else if (password.length < 8) {
        errors.password = "Le mot de passe est trop court. Veuillez entrer au moins 8 caractères.";
      }

      if (password !== confirmPassword) {
        errors.confirmPassword = "Les mots de passe ne correspondent pas. Veuillez vérifier.";
      }
    } else {
      if (!email || !password) {
        errors.general = "Veuillez remplir tous les champs.";
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) {
      errors.email = "Veuillez entrer votre adresse email.";
    } else if (!emailRegex.test(email)) {
      errors.email = "Format invalide. Utilisez un format standard, ex: nom@exemple.com.";
    }

    return errors;
  };

  const handleBlur = (field) => {
    setTouched({ ...touched, [field]: true });
    const validationErrors = validateForm();
    if (validationErrors[field]) {
      setFormErrors(prev => ({ ...prev, [field]: validationErrors[field] }));
    } else {
      setFormErrors(prev => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setFormErrors(validationErrors);
      return; 
    }
    
    setFormErrors({});
    try {
      const endpoint = mode === 'register' ? '/auth/register' : '/auth/login';
      const payload = mode === 'register'
        ? { fullName, email, phone, password }
        : { email, password };
      
      const { data } = await api.post(endpoint, payload);
      loginUser(data.user, data.token);
      const role = data.user.role;
      navigate(role === 'ADMIN' ? '/admin' : role === 'DRIVER' ? '/conducteur' : '/');
      
    } catch (err) {
      setError(err.response?.data?.message || 'Impossible de contacter le serveur. Vérifiez que l’API est démarrée.');
    }
  };

  return (
    <div className="max-w-[1280px] mx-auto px-margin-mobile sm:px-margin py-space-xl">
      <div className="grid grid-cols-1 lg:grid-cols-12 bg-surface-container-lowest dark:bg-slate-800 rounded-2xl shadow-xl overflow-hidden border border-slate-border/60 dark:border-slate-700">
        
        {/* Left Visual Panel */}
        <div className="lg:col-span-5 bg-gradient-to-br from-slate-dark via-primary to-primary-container text-white p-space-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center gap-2 mb-space-xl">
              <img src={logoSvg} alt="Babana Go" className="h-10 w-auto bg-white rounded-lg p-1" />
              <span className="font-headline-sm font-bold">Babana Go</span>
            </div>
            <h1 className="font-headline-lg mb-space-md">
              Rejoignez la communauté du covoiturage au Cameroun
            </h1>
            <p className="font-body-md text-white/85">
              Chaque nouveau compte est créé avec le profil <strong>Passager</strong> par défaut pour réserver immédiatement. Vous pourrez ensuite soumettre votre dossier pour devenir <strong>Conducteur vérifié</strong>.
            </p>
          </div>

          <div className="space-y-2 pt-space-xl text-body-sm text-primary-fixed">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Réservation avec acompte sécurisé (OM / MoMo)</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-[18px]">check_circle</span>
              <span>Chat intégré avec votre conducteur</span>
            </div>
          </div>
        </div>

        {/* Right Form Panel */}
        <div className="lg:col-span-7 p-space-xl lg:p-12">
          <div className="inline-flex bg-surface-container-low dark:bg-slate-900 p-1 rounded-lg mb-space-lg">
            <button
              type="button"
              onClick={() => { setMode('login'); setFormErrors({}); setTouched({}); }}
              className={`px-4 py-2 rounded-lg font-label-lg transition-all ${
                mode === 'login' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant dark:text-slate-400'
              }`}
            >
              Connexion
            </button>
            <button
              type="button"
              onClick={() => { setMode('register'); setFormErrors({}); setTouched({}); }}
              className={`px-4 py-2 rounded-lg font-label-lg transition-all ${
                mode === 'register' ? 'bg-primary text-on-primary shadow-sm' : 'text-on-surface-variant dark:text-slate-400'
              }`}
            >
              Inscription
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-space-md">
            
            {error && (
              <div className="p-3 rounded-lg bg-alert-red/10 text-alert-red font-label-md" role="alert">
                {error}
              </div>
            )}

            {mode === 'register' && (
              <>
                <div>
                  <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Nom complet</label>
                  <input
                    type="text"
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    onBlur={() => handleBlur('fullName')}
                    placeholder="Ex. NKOTTO Parfait"
                    autoComplete="off" // <-- AJOUT ICI
                    className={`w-full rounded-lg border px-3 py-2.5 text-slate-dark dark:text-white transition-colors ${
                      formErrors.fullName ? 'border-alert-red bg-red-50 dark:bg-red-900/20' : 'border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900'
                    }`}
                  />
                  {formErrors.fullName && (
                    <p className="mt-1 text-sm text-alert-red flex items-start gap-1">
                      <span className="material-symbols-outlined text-[16px] mt-0.5">error</span> {formErrors.fullName}
                    </p>
                  )}
                </div>
                
                <div>
                  <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Téléphone (WhatsApp / MoMo)</label>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    onBlur={() => handleBlur('phone')}
                    placeholder="Ex: 6 90 11 22 33"
                    autoComplete="off" // <-- AJOUT ICI
                    className={`w-full rounded-lg border px-3 py-2.5 text-slate-dark dark:text-white transition-colors ${
                      formErrors.phone ? 'border-alert-red bg-red-50 dark:bg-red-900/20' : 'border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900'
                    }`}
                  />
                  {formErrors.phone && (
                    <p className="mt-1 text-sm text-alert-red flex items-start gap-1">
                      <span className="material-symbols-outlined text-[16px] mt-0.5">error</span> {formErrors.phone}
                    </p>
                  )}
                </div>
              </>
            )}

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Adresse e-mail</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                onBlur={() => handleBlur('email')}
                placeholder="vous@exemple.cm"
                autoComplete="off" // <-- AJOUT ICI
                className={`w-full rounded-lg border px-3 py-2.5 text-slate-dark dark:text-white transition-colors ${
                  formErrors.email ? 'border-alert-red bg-red-50 dark:bg-red-900/20' : 'border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900'
                }`}
              />
              {formErrors.email && (
                <p className="mt-1 text-sm text-alert-red flex items-start gap-1">
                  <span className="material-symbols-outlined text-[16px] mt-0.5">error</span> {formErrors.email}
                </p>
              )}
            </div>

            <div>
              <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Mot de passe</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                onBlur={() => handleBlur('password')}
                placeholder="8 caractères minimum"
                autoComplete="new-password" // <-- AJOUT ICI
                className={`w-full rounded-lg border px-3 py-2.5 text-slate-dark dark:text-white transition-colors ${
                  formErrors.password ? 'border-alert-red bg-red-50 dark:bg-red-900/20' : 'border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900'
                }`}
              />
              {formErrors.password && (
                <p className="mt-1 text-sm text-alert-red flex items-start gap-1">
                  <span className="material-symbols-outlined text-[16px] mt-0.5">error</span> {formErrors.password}
                </p>
              )}
            </div>

            {mode === 'register' && (
              <div>
                <label className="block font-label-md text-slate-dark dark:text-slate-200 mb-1">Confirmer le mot de passe</label>
                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  onBlur={() => handleBlur('confirmPassword')}
                  placeholder="Réécrivez le mot de passe"
                  autoComplete="new-password" // <-- AJOUT ICI
                  className={`w-full rounded-lg border px-3 py-2.5 text-slate-dark dark:text-white transition-colors ${
                    formErrors.confirmPassword ? 'border-alert-red bg-red-50 dark:bg-red-900/20' : 'border-slate-border dark:border-slate-700 bg-surface-container-low dark:bg-slate-900'
                  }`}
                />
                {formErrors.confirmPassword && (
                  <p className="mt-1 text-sm text-alert-red flex items-start gap-1">
                    <span className="material-symbols-outlined text-[16px] mt-0.5">error</span> {formErrors.confirmPassword}
                  </p>
                )}
              </div>
            )}

            {mode === 'register' && (
              <div className="p-3 rounded-lg bg-secondary-container/60 text-on-secondary-fixed font-body-sm flex items-center gap-2">
                <span className="material-symbols-outlined text-primary text-[18px]">person_check</span>
                <span>Votre compte sera créé automatiquement avec le rôle <strong>Passager</strong> par défaut.</span>
              </div>
            )}

            <button
              type="submit"
              className="w-full py-3 bg-primary hover:bg-primary-container text-on-primary font-headline-sm rounded-lg shadow-md transition-all"
            >
              {mode === 'login' ? 'Se connecter' : 'Créer mon compte Passager'}
            </button>
          </form>
          <input type="text" style={{ display: 'none' }} />
        </div>
      </div>
    </div>
  );
}
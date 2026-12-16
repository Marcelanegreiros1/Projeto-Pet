
import React, { useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowLeft, ArrowRight, CalendarDays, Check, ChevronDown, ChevronLeft,
  ChevronRight, CircleHelp, Clock3, Dog, Eye, EyeOff, Heart, House,
  MapPin, Menu, PawPrint, Play, Search, SlidersHorizontal, Sparkles,
  X, Cat, Mail, LockKeyhole, UserRound, MapPinned, CheckCircle2,
  LoaderCircle, Info, RotateCcw, Send, ShieldCheck
} from 'lucide-react';
import './styles.css';
import './appointments.css';

const photos = {
  luna: 'https://images.unsplash.com/photo-1552053831-71594a27632d?auto=format&fit=crop&w=1200&q=85',
  nino: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=1200&q=85',
  frida: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=1200&q=85',
  pipoca: 'https://images.unsplash.com/photo-1583337130417-3346a1be7dee?auto=format&fit=crop&w=1200&q=85',
  bento: 'https://images.unsplash.com/photo-1583511655857-d19b40a7a54e?auto=format&fit=crop&w=1200&q=85',
  nina: 'https://images.unsplash.com/photo-1573865526739-10659fec78a5?auto=format&fit=crop&w=1200&q=85'
};

const pets = [
  { id: 'luna', name: 'Luna', age: '2 anos', ageMonths: 24, size: 'Médio', sex: 'Fêmea', coat: 'Curta', color: 'Caramelo', breed: 'SRD', temperament: ['Carinhosa', 'Calma'], specialNeeds: false, children: true, petsOk: true, distance: 4, description: 'Um raio de sol em forma de cachorrinha. Adora passeios tranquilos, cafuné atrás da orelha e estar pertinho de gente.', image: photos.luna, gallery: [photos.luna, photos.bento], tag: 'Acolhedora' },
  { id: 'nino', name: 'Nino', age: '8 meses', ageMonths: 8, size: 'Pequeno', sex: 'Macho', coat: 'Curta', color: 'Branco e caramelo', breed: 'SRD', temperament: ['Brincalhão', 'Curioso'], specialNeeds: false, children: true, petsOk: true, distance: 7, description: 'Curioso e cheio de energia boa. Está aprendendo a passear na guia e ama brinquedos que fazem barulho.', image: photos.nino, tag: 'Cheio de vida' },
  { id: 'frida', name: 'Frida', age: '3 anos', ageMonths: 36, size: 'Pequeno', sex: 'Fêmea', coat: 'Curta', color: 'Tricolor', breed: 'SRD', temperament: ['Independente', 'Tranquila'], specialNeeds: true, children: false, petsOk: false, distance: 9, description: 'Companhia serena e observadora. Frida tem uma visão especial do mundo e se guia pelo carinho e pela rotina.', image: photos.frida, tag: 'Olhar especial' },
  { id: 'pipoca', name: 'Pipoca', age: '1 ano', ageMonths: 12, size: 'Pequeno', sex: 'Macho', coat: 'Ondulada', color: 'Branco', breed: 'Poodle', temperament: ['Sociável', 'Brincalhão'], specialNeeds: false, children: true, petsOk: true, distance: 12, description: 'Sociável com todos e pronto para descobrir o mundo ao seu lado. Um companheiro para passeios e tardes no sofá.', image: photos.pipoca, tag: 'Bom de companhia' },
  { id: 'bento', name: 'Bento', age: '5 anos', ageMonths: 60, size: 'Grande', sex: 'Macho', coat: 'Curta', color: 'Marrom', breed: 'SRD', temperament: ['Calmo', 'Carinhoso'], specialNeeds: false, children: true, petsOk: false, distance: 15, description: 'Um grandão gentil que prefere passeios sem pressa. Procura uma família que goste de momentos quietinhos.', image: photos.bento, tag: 'Coração gigante' },
  { id: 'nina', name: 'Nina', age: '1 ano e meio', ageMonths: 18, size: 'Pequeno', sex: 'Fêmea', coat: 'Curta', color: 'Cinza', breed: 'SRD', temperament: ['Curiosa', 'Carinhosa'], specialNeeds: false, children: false, petsOk: true, distance: 6, description: 'Uma exploradora de bigodes que adora janelas ensolaradas, bolinhas de papel e um cantinho só dela.', image: photos.nina, tag: 'Curiosa por natureza' }
];

const initialFilters = { animal: 'Todos', size: 'Todos', sex: 'Todos', coat: 'Todos', color: 'Todas', breed: 'Todas', temperament: 'Todos', age: 'Todas', specialNeeds: 'Todos', compatibility: 'Todos', distance: 25 };

const petGallery = {
  luna: [photos.luna, photos.bento],
  nino: [photos.nino, photos.pipoca],
  frida: [photos.frida, photos.nina],
  pipoca: [photos.pipoca, photos.nino],
  bento: [photos.bento, photos.luna],
  nina: [photos.nina, photos.frida]
};

const visitAvailability = [
  { date: '2026-12-19', day: 'Sábado', dayNumber: '19', month: 'Dez', label: 'Sábado, 19 de dezembro', times: ['10:30', '14:00'] },
  { date: '2026-12-21', day: 'Segunda', dayNumber: '21', month: 'Dez', label: 'Segunda, 21 de dezembro', times: ['10:30', '15:00'] },
  { date: '2026-12-22', day: 'Terça', dayNumber: '22', month: 'Dez', label: 'Terça, 22 de dezembro', times: ['09:30', '14:30'] }
];

const prototypeSpec = {
  screens: [
    ['SCR-01', 'Entrar', 'Autenticar ou iniciar cadastro.'],
    ['SCR-02', 'Criar conta', 'Registrar email e senha com confirmação.'],
    ['SCR-03', 'Início', 'Apresentar a ONG, menus e localização.'],
    ['SCR-04', 'Busca', 'Iniciar busca de animais disponíveis.'],
    ['SCR-05', 'Filtros', 'Definir perfil do animal e preferências.'],
    ['SCR-06', 'Resultados', 'Explorar animais compatíveis.'],
    ['SCR-07', 'Perfil do animal', 'Conhecer o animal e iniciar visita.'],
    ['SCR-08', 'Cadastro do tutor', 'Completar dados antes do agendamento.'],
    ['SCR-09', 'Escolher horário', 'Selecionar uma data e horário disponíveis na ONG.'],
    ['SCR-10', 'Visita confirmada', 'Exibir horário selecionado e simular envio do email.'],
    ['SCR-11', 'Minhas visitas', 'Consultar todos os agendamentos da pessoa.']
  ],
  navigation_flow: [
    'SCR-01 → SCR-02 → SCR-03',
    'SCR-01 → SCR-03 (login válido)',
    'SCR-03 → SCR-04 → SCR-05 → SCR-06',
    'SCR-06 → SCR-07 → SCR-08 → SCR-09 → SCR-10 → SCR-11',
    'SCR-07 → SCR-09 (cadastro já completo)',
    'SCR-03 → SCR-11'
  ],
  user_interactions: [
    'Entrar / criar conta: valida campos, mostra processamento e feedback.',
    'Localização: permite ativar ou continuar sem compartilhar.',
    'Filtros: seleção atualiza a contagem e os resultados.',
    'Animal: abrir perfil, navegar galeria e favoritar.',
    'Agendar visita: exige cadastro completo e escolha de data/horário disponível.',
    'Minhas visitas: exibe os agendamentos feitos e permite abrir o perfil do animal.'
  ],
  validation_rules: [
    'Email em formato válido e senha com ao menos 6 caracteres.',
    'Confirmação de senha deve ser igual à senha informada.',
    'Nome completo, CPF válido, endereço, residência, rotina e horário obrigatório.',
    'CPF validado pelos dígitos verificadores; campos inválidos bloqueiam avanço.'
  ],
  feedback_states: [
    'Loading: autenticação, busca e envio da confirmação.',
    'Sucesso: conta criada, filtros aplicados, horário reservado e visita confirmada.',
    'Erro: credenciais inválidas, validação de formulário ou envio simulado.',
    'Localização: permissão aceita ou recusada sem bloquear a jornada.'
  ]
};

const screenNames = { login: 'Entrar', signup: 'Criar conta', home: 'Início', search: 'Encontrar', filters: 'Preferências', results: 'Animais', detail: 'Perfil do animal', profile: 'Seus dados', schedule: 'Escolher horário', confirmation: 'Visita confirmada', visits: 'Minhas visitas' };

function validCpf(value) {
  const cpf = value.replace(/\D/g, '');
  if (cpf.length !== 11 || /^(\d)\1{10}$/.test(cpf)) return false;
  const digit = (slice, factor) => {
    const sum = slice.split('').reduce((total, number) => total + Number(number) * factor--, 0);
    const remainder = (sum * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };
  return digit(cpf.slice(0, 9), 10) === Number(cpf[9]) && digit(cpf.slice(0, 10), 11) === Number(cpf[10]);
}

function App() {
  const [screen, setScreen] = useState('login');
  const [history, setHistory] = useState([]);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmationPassword, setConfirmationPassword] = useState('');
  const [profile, setProfile] = useState({ name: '', cpf: '', address: '', residence: '', routine: '', observation: '' });
  const [filters, setFilters] = useState(initialFilters);
  const [selectedPet, setSelectedPet] = useState(null);
  const [favorites, setFavorites] = useState([]);
  const [galleryIndex, setGalleryIndex] = useState(0);
  const [location, setLocation] = useState('São Paulo, SP');
  const [locationChoice, setLocationChoice] = useState(null);
  const [modal, setModal] = useState('');
  const [inspectorTab, setInspectorTab] = useState('screens');
  const [status, setStatus] = useState(null);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [appointments, setAppointments] = useState([]);
  const [currentAppointment, setCurrentAppointment] = useState(null);
  const [selectedVisitDate, setSelectedVisitDate] = useState(visitAvailability[0].date);
  const [selectedVisitTime, setSelectedVisitTime] = useState('');
  const [visit, setVisit] = useState({ date: 'Sábado, 19 de dezembro', time: '10:30' });
  const [videoPlaying, setVideoPlaying] = useState(false);

  const navigate = (next, replace = false) => {
    setHistory((previous) => replace ? previous : [...previous, screen]);
    setScreen(next);
    setStatus(null);
    setGalleryIndex(0);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };
  const goBack = () => {
    const previous = history.at(-1);
    if (previous) { setScreen(previous); setHistory((items) => items.slice(0, -1)); setStatus(null); }
    else navigate('home');
  };
  const flash = (type, message) => setStatus({ type, message });
  const simulate = (callback, message = '') => {
    setLoading(true);
    setStatus(message ? { type: 'loading', message } : null);
    window.setTimeout(() => { setLoading(false); callback(); }, 650);
  };
  const updateFilter = (key, value) => setFilters((current) => ({ ...current, [key]: value }));
  const matchingPets = pets.filter((pet) => {
    const checks = [
      filters.animal === 'Todos' || (filters.animal === 'Cães' ? pet.id !== 'frida' && pet.id !== 'nina' : pet.id === 'frida' || pet.id === 'nina'),
      filters.size === 'Todos' || pet.size === filters.size,
      filters.sex === 'Todos' || pet.sex === filters.sex,
      filters.coat === 'Todos' || pet.coat === filters.coat,
      filters.color === 'Todas' || pet.color === filters.color,
      filters.breed === 'Todas' || pet.breed === filters.breed,
      filters.temperament === 'Todos' || pet.temperament.includes(filters.temperament),
      filters.age === 'Todas' || (filters.age === 'Filhote' ? pet.ageMonths < 12 : filters.age === 'Adulto' ? pet.ageMonths >= 12 && pet.ageMonths < 84 : pet.ageMonths >= 84),
      filters.specialNeeds === 'Todos' || (filters.specialNeeds === 'Sim' ? pet.specialNeeds : !pet.specialNeeds),
      filters.compatibility === 'Todos' || (filters.compatibility === 'Com crianças' ? pet.children : filters.compatibility === 'Com outros animais' ? pet.petsOk : pet.children && pet.petsOk),
      pet.distance <= Number(filters.distance)
    ];
    return checks.every(Boolean);
  });
  const toggleFavorite = (petId) => setFavorites((items) => items.includes(petId) ? items.filter((id) => id !== petId) : [...items, petId]);

  const login = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email) || password.length < 6) { flash('error', 'Confira seu email e informe uma senha com pelo menos 6 caracteres.'); return; }
    simulate(() => {
      if (email.toLowerCase() === 'ana@email.com' && password === 'adote123') navigate('home');
      else flash('error', 'Email ou senha não conferem. Para testar, use ana@email.com e adote123.');
    }, 'Conferindo seus dados…');
  };
  const signup = (event) => {
    event.preventDefault();
    if (!/^\S+@\S+\.\S+$/.test(email)) { flash('error', 'Informe um email válido para continuar.'); return; }
    if (password.length < 6) { flash('error', 'Sua senha precisa ter pelo menos 6 caracteres.'); return; }
    if (password !== confirmationPassword) { flash('error', 'As senhas estão diferentes. Confira e tente novamente.'); return; }
    simulate(() => { flash('success', 'Conta criada! Vamos encontrar um novo amigo.'); window.setTimeout(() => navigate('home'), 600); }, 'Criando sua conta…');
  };
  const completeProfile = (event) => {
    event.preventDefault();
    const missing = Object.entries(profile).find(([key, value]) => key !== 'observation' && !value.trim());
    if (missing) { flash('error', 'Preencha todos os campos obrigatórios para seguir.'); return; }
    if (!validCpf(profile.cpf)) { flash('error', 'Esse CPF não parece válido. Confira os números e tente novamente.'); return; }
    simulate(() => { setSelectedVisitDate(visitAvailability[0].date); setSelectedVisitTime(''); flash('success', 'Cadastro completo. Escolha um horário para a visita.'); window.setTimeout(() => navigate('schedule'), 500); }, 'Salvando seu cadastro…');
  };
  const confirmVisit = () => simulate(() => { flash('success', `Confirmação enviada para ${email || 'seu email'}.`); }, 'Enviando confirmação por email…');
  const profileIsComplete = profile.name.trim() && validCpf(profile.cpf) && profile.address.trim() && profile.residence && profile.routine.trim();
  const openVisitFlow = () => {
    setSelectedVisitDate(visitAvailability[0].date);
    setSelectedVisitTime('');
    navigate(profileIsComplete ? 'schedule' : 'profile');
  };
  const chooseVisitDate = (date) => { setSelectedVisitDate(date); setSelectedVisitTime(''); setStatus(null); };
  const chooseVisitTime = (time) => { setSelectedVisitTime(time); setStatus(null); };


  const scheduleVisit = () => {
    const selectedDay = visitAvailability.find(({ date }) => date === selectedVisitDate);
    if (!selectedDay || !selectedDay.times.includes(selectedVisitTime)) { flash('error', 'Escolha uma data e um horário disponível para continuar.'); return; }
    simulate(() => {
      const appointment = {
        id: `${Date.now()}`,
        petId: selectedPet?.id,
        petName: selectedPet?.name || 'Seu novo amigo',
        date: selectedDay.label,
        dateISO: selectedDay.date,
        time: selectedVisitTime,
        email: email || 'ana@email.com',
        address: 'Rua das Acácias, 142 · Vila Mariana'
      };
      setAppointments((current) => [appointment, ...current]);
      setCurrentAppointment(appointment);
      navigate('confirmation');
      flash('success', 'Visita reservada com sucesso.');
    }, 'Confirmando seu horário com a ONG…');
  };
  const applyFilters = () => simulate(() => { navigate('results'); flash('success', `${matchingPets.length} companheiro${matchingPets.length === 1 ? '' : 's'} encontrado${matchingPets.length === 1 ? '' : 's'}.`); }, 'Buscando animais que combinam com você…');
  const setProfileField = (field, value) => setProfile((current) => ({ ...current, [field]: value }));

  const statusBanner = status && <div className={`feedback ${status.type}`} role="status" aria-live="polite">
    {status.type === 'loading' ? <LoaderCircle size={17} className="spin" /> : status.type === 'success' ? <CheckCircle2 size={17} /> : <Info size={17} />}
    <span>{status.message}</span>{status.type !== 'loading' && <button className="icon-button feedback-close" onClick={() => setStatus(null)} aria-label="Fechar aviso"><X size={15} /></button>}
  </div>;

  const Header = ({ back = false, onBack, title = 'Patas & Afeto' }) => <header className="topbar">
    <div className="topbar-left">
      {back && <button className="icon-button back-button" onClick={onBack || goBack} aria-label="Voltar"><ArrowLeft size={19} /></button>}
      <button className="brand" onClick={() => navigate('home')} aria-label="Patas & Afeto, início"><span className="brand-mark"><PawPrint size={17} fill="currentColor" /></span><span>{title}</span></button>
    </div>
    <div className="topbar-right"><span className="topbar-location"><MapPin size={14} /> {location}</span><button className="icon-button flow-button" onClick={() => setModal('inspector')} aria-label="Abrir mapa do fluxo" title="Mapa do fluxo"><Menu size={19} /></button></div>
  </header>;

  const Progress = ({ current }) => <div className="progress-wrap" aria-label={`Etapa ${current} de 3`}><div className="progress-track"><span style={{ width: `${current * 33.333}%` }} /></div><div className="progress-label">Etapa {current} de 3 <span>{current === 1 ? 'Encontre' : current === 2 ? 'Conheça' : 'Agende'}</span></div></div>;

  const PetCard = ({ pet }) => <article className="pet-card">
    <button className="pet-photo-button" onClick={() => { setSelectedPet(pet); navigate('detail'); }} aria-label={`Ver perfil de ${pet.name}`}>
      <img className="pet-card-photo" src={pet.image} alt={`${pet.name}, ${pet.age}`} loading="lazy" />
      <span className="pet-tag">{pet.tag}</span>
    </button>
    <button className={`favorite-button ${favorites.includes(pet.id) ? 'is-favorite' : ''}`} onClick={() => toggleFavorite(pet.id)} aria-label={favorites.includes(pet.id) ? `Remover ${pet.name} dos favoritos` : `Favoritar ${pet.name}`}><Heart size={18} fill={favorites.includes(pet.id) ? 'currentColor' : 'none'} /></button>
    <div className="pet-card-info"><div className="pet-name-row"><h3>{pet.name}</h3><span>{pet.age}</span></div><p>{pet.size} <i /> {pet.sex} <i /> {pet.distance} km</p><button className="text-link" onClick={() => { setSelectedPet(pet); navigate('detail'); }}>Conhecer {pet.name}<ArrowRight size={14} /></button></div>
  </article>;

  const SelectField = ({ label, value, options, onChange, full = false, id }) => <label className={`field select-field ${full ? 'field-full' : ''}`} htmlFor={id}>
    <span>{label}</span><span className="select-wrap"><select id={id} value={value} onChange={(event) => onChange(event.target.value)}>{options.map((option) => <option key={option}>{option}</option>)}</select><ChevronDown size={16} /></span>
  </label>;

  return <div className="app-shell">
    {screen === 'schedule' && <ScheduleScreen Header={Header} Progress={Progress} statusBanner={statusBanner} loading={loading} selectedPet={selectedPet} selectedVisitDate={selectedVisitDate} selectedVisitTime={selectedVisitTime} onChooseDate={chooseVisitDate} onChooseTime={chooseVisitTime} onConfirm={scheduleVisit} goBack={goBack}/>}

    {screen === 'visits' && <VisitsScreen Header={Header} appointments={appointments} onHome={() => navigate('home')} onSearch={() => navigate('search')} onViewPet={(pet) => { setSelectedPet(pet); navigate('detail'); }}/ >}
    {screen === 'login' && <main className="auth-screen">
      <div className="auth-aside"><div className="aside-inner"><div className="brand brand-light"><span className="brand-mark"><PawPrint size={17} fill="currentColor" /></span><span>Patas & Afeto</span></div><div className="aside-copy"><span className="eyebrow eyebrow-light">ENCONTROS QUE MUDAM VIDAS</span><h1>Um lar muda tudo.<br /><em>Dois, na verdade.</em></h1><p>O próximo capítulo da sua história pode ter quatro patas e um focinho curioso.</p></div><div className="aside-image-wrap"><img src={photos.luna} alt="Cachorrinha caramelo à espera de um lar" /><span className="aside-image-note"><Heart size={15} fill="currentColor" /> Luna está esperando por você</span></div><div className="aside-footer">ONG Patas & Afeto <span>•</span> São Paulo, SP</div></div></div>
      <div className="auth-main"><div className="auth-form-wrap"><div className="mobile-brand"><span className="brand-mark"><PawPrint size={17} fill="currentColor" /></span>Patas & Afeto</div><span className="eyebrow">BOM TER VOCÊ AQUI</span><h2>Entre na sua conta</h2><p className="auth-subtitle">Seu próximo melhor amigo está mais perto do que imagina.</p>{statusBanner}
        <form className="form-stack" onSubmit={login} noValidate>
          <label className="field" htmlFor="login-email"><span>Email</span><span className="input-wrap"><Mail size={17} /><input id="login-email" type="email" autoComplete="email" placeholder="voce@email.com" value={email} onChange={(event) => setEmail(event.target.value)} /></span></label>
          <label className="field" htmlFor="login-password"><span>Senha</span><span className="input-wrap"><LockKeyhole size={17} /><input id="login-password" type={showPassword ? 'text' : 'password'} autoComplete="current-password" placeholder="Sua senha" value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" className="password-toggle" aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'} onClick={() => setShowPassword(!showPassword)}>{showPassword ? <EyeOff size={17} /> : <Eye size={17} />}</button></span></label>
          <button type="submit" className="button button-primary button-wide" disabled={loading}>{loading ? <><LoaderCircle size={17} className="spin" /> Entrando…</> : <>Entrar <ArrowRight size={17} /></>}</button>
        </form>
        <div className="auth-switch">Ainda não tem uma conta? <button onClick={() => { setStatus(null); navigate('signup'); }}>Criar cadastro</button></div>
        <div className="demo-login"><span className="demo-icon"><Sparkles size={16} /></span><div><strong>Quer explorar o protótipo?</strong><small>Acesse com ana@email.com <span>·</span> adote123</small></div><button onClick={() => { setEmail('ana@email.com'); setPassword('adote123'); flash('success', 'Dados de demonstração preenchidos.'); }}>Usar acesso <ArrowRight size={13} /></button></div>
        <p className="auth-privacy"><ShieldCheck size={14} /> Seus dados são tratados com carinho e responsabilidade.</p>
      </div></div>
    </main>}

    {screen === 'signup' && <><Header back /><main className="page auth-page"><div className="narrow-content"><Progress current={1}/><span className="eyebrow">PRIMEIRO, VAMOS NOS CONHECER</span><h1 className="page-title">Crie sua conta</h1><p className="page-lead">É rapidinho. Depois, você pode encontrar seu novo melhor amigo.</p>{statusBanner}
      <form className="form-stack signup-form" onSubmit={signup} noValidate>
        <label className="field" htmlFor="signup-email"><span>Email</span><span className="input-wrap"><Mail size={17}/><input id="signup-email" type="email" autoComplete="email" placeholder="voce@email.com" value={email} onChange={(event) => setEmail(event.target.value)} /></span></label>
        <label className="field" htmlFor="signup-password"><span>Senha</span><span className="input-wrap"><LockKeyhole size={17}/><input id="signup-password" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Pelo menos 6 caracteres" value={password} onChange={(event) => setPassword(event.target.value)} /><button type="button" className="password-toggle" onClick={() => setShowPassword(!showPassword)} aria-label={showPassword ? 'Ocultar senha' : 'Mostrar senha'}>{showPassword ? <EyeOff size={17}/> : <Eye size={17}/>}</button></span></label>
        <label className="field" htmlFor="signup-confirm"><span>Confirme sua senha</span><span className="input-wrap"><LockKeyhole size={17}/><input id="signup-confirm" type={showPassword ? 'text' : 'password'} autoComplete="new-password" placeholder="Digite a senha novamente" value={confirmationPassword} onChange={(event) => setConfirmationPassword(event.target.value)} /></span></label>
        <p className="field-hint"><ShieldCheck size={14}/> Sua senha deve ter ao menos 6 caracteres.</p>
        <button className="button button-primary button-wide" type="submit" disabled={loading}>{loading ? <><LoaderCircle size={17} className="spin"/> Criando conta…</> : <>Criar minha conta <ArrowRight size={17}/></>}</button>
      </form><p className="center-note">Já tem uma conta? <button className="inline-button" onClick={() => navigate('login')}>Entrar</button></p>
    </div></main></>}

    {screen === 'home' && <><Header/><main className="page home-page"><section className="welcome-row"><div><span className="eyebrow">ONG PATAS & AFETO <span className="verified-dot"><Check size={10}/></span></span><h1 className="page-title">Oi, Ana <span className="wave">♡</span></h1><p className="page-lead">Tem um encontro especial esperando por você.</p></div><div className="avatar">A</div></section>
      <section className="location-strip"><span className="location-icon"><MapPin size={19}/></span><div><strong>{locationChoice === 'allowed' ? 'Perto de você' : 'Encontre animais perto de você'}</strong><small>{locationChoice === 'allowed' ? `Busca em um raio de ${filters.distance} km` : 'Ative sua localização para ver quem está por perto.'}</small></div>{locationChoice === null ? <button className="button button-small" onClick={() => setModal('location')}>Ativar</button> : <button className="icon-button" aria-label="Alterar localização" onClick={() => setModal('location')}><ChevronRight size={18}/></button>}</section>
      <button className="visits-shortcut" onClick={() => navigate('visits')}><span className="visits-shortcut-icon"><CalendarDays size={18}/></span><span><strong>Minhas visitas</strong><small>{appointments.length ? `${appointments.length} visita${appointments.length === 1 ? '' : 's'} agendada${appointments.length === 1 ? '' : 's'}` : 'Nenhuma visita agendada'}</small></span><ArrowRight size={16}/></button>
      <section className="home-hero"><img src={photos.nino} alt="Cãozinho olhando com curiosidade"/><div className="home-hero-shade"/><div className="home-hero-copy"><span className="eyebrow eyebrow-light">UM NOVO COMEÇO TE ESPERA</span><h2>Seu novo melhor<br/>amigo está por aí.</h2><p>Vamos encontrar alguém que combine com você?</p><button className="button button-light" onClick={() => navigate('search')}>Encontrar meu amigo <ArrowRight size={16}/></button></div><div className="hero-count"><span>01</span> / 06</div></section>
      <section className="home-section"><div className="section-heading"><div><span className="eyebrow">COM CARINHO, PARA VOCÊ</span><h2>Um pouquinho da ONG</h2></div><button className="text-link" onClick={() => setModal('about')}>Conheça a ONG <ArrowRight size={14}/></button></div><div className="ngo-intro"><div className="ngo-stamp"><PawPrint size={25}/></div><div><strong>Patas & Afeto</strong><p>Há 8 anos, cuidamos de animais resgatados e encontramos famílias que combinam com cada jeitinho. Mais de 430 histórias felizes começaram aqui.</p><span><MapPin size={13}/> Vila Mariana, São Paulo</span></div></div></section>
      <section className="home-section near-section"><div className="section-heading"><div><span className="eyebrow">QUEM SABE É O SEU?</span><h2>Conheça alguns focinhos</h2></div><button className="text-link" onClick={() => navigate('results')}>Ver todos <ArrowRight size={14}/></button></div><div className="pet-grid home-pet-grid">{pets.slice(0, 3).map((pet) => <PetCard key={pet.id} pet={pet}/>)}</div></section>
    </main><BottomNav active="home" onSearch={() => navigate('search')} onHome={() => navigate('home')} onFavorites={() => { setFilters(initialFilters); navigate('results'); }}/></>}

    {screen === 'search' && <><Header back/><main className="page search-page"><Progress current={1}/><div className="search-heading"><span className="eyebrow">UM ENCONTRO COMEÇA AQUI</span><h1 className="page-title">Encontrar seu<br/><em>novo amigo.</em></h1><p className="page-lead">Cada animal tem um jeitinho único. Conte o que combina com a sua vida.</p></div><div className="search-illustration"><img src={photos.pipoca} alt="Cãozinho branco pronto para ser adotado"/><div className="search-illustration-note"><PawPrint size={15}/> Vamos achar seu par perfeito</div></div><button className="button button-primary button-wide" onClick={() => navigate('filters')}>Escolher preferências <SlidersHorizontal size={17}/></button><button className="button button-quiet button-wide" onClick={() => { setFilters(initialFilters); navigate('results'); }}>Ver todos os animais <ArrowRight size={16}/></button><p className="center-note"><ShieldCheck size={14}/> A busca ajuda você a encontrar perfis compatíveis, sem compromisso.</p></main><BottomNav active="search" onSearch={() => navigate('search')} onHome={() => navigate('home')} onFavorites={() => navigate('results')}/></>}

    {screen === 'filters' && <><Header back/><main className="page filter-page"><Progress current={1}/><span className="eyebrow">DO SEU JEITINHO</span><h1 className="page-title">Quem combina<br/>com sua vida?</h1><p className="page-lead">Você pode escolher mais de uma preferência ou deixar em aberto.</p>{statusBanner}
      <section className="filter-section"><h2>Sobre ele</h2><div className="filter-grid">
        <SelectField id="filter-animal" label="Tipo de animal" value={filters.animal} options={['Todos','Cães','Gatos']} onChange={(value) => updateFilter('animal', value)}/>
        <SelectField id="filter-size" label="Porte" value={filters.size} options={['Todos','Pequeno','Médio','Grande']} onChange={(value) => updateFilter('size', value)}/>
        <SelectField id="filter-sex" label="Sexo" value={filters.sex} options={['Todos','Fêmea','Macho']} onChange={(value) => updateFilter('sex', value)}/>
        <SelectField id="filter-coat" label="Tipo de pelagem" value={filters.coat} options={['Todos','Curta','Longa','Ondulada']} onChange={(value) => updateFilter('coat', value)}/>
        <SelectField id="filter-color" label="Cor da pelagem" value={filters.color} options={['Todas','Caramelo','Branco e caramelo','Tricolor','Branco','Marrom','Cinza']} onChange={(value) => updateFilter('color', value)}/>
        <SelectField id="filter-breed" label="Raça" value={filters.breed} options={['Todas','SRD','Poodle']} onChange={(value) => updateFilter('breed', value)}/>
        <SelectField id="filter-temperament" label="Temperamento" value={filters.temperament} options={['Todos','Carinhosa','Calma','Brincalhão','Curioso','Curiosa','Independente','Sociável']} onChange={(value) => updateFilter('temperament', value)}/>
        <SelectField id="filter-age" label="Idade" value={filters.age} options={['Todas','Filhote','Adulto','Idoso']} onChange={(value) => updateFilter('age', value)}/>
        <SelectField id="filter-special" label="Necessidades especiais" value={filters.specialNeeds} options={['Todos','Sim','Não']} onChange={(value) => updateFilter('specialNeeds', value)}/>
        <SelectField id="filter-compatibility" label="Compatibilidade" value={filters.compatibility} options={['Todos','Com crianças','Com outros animais','Crianças e animais']} onChange={(value) => updateFilter('compatibility', value)}/>
      </div></section>
      <section className="distance-filter"><div className="distance-title"><div><MapPinned size={17}/><strong>Distância máxima</strong></div><span>Até {filters.distance} km</span></div><input aria-label="Distância máxima em quilômetros" type="range" min="1" max="25" value={filters.distance} onChange={(event) => updateFilter('distance', event.target.value)}/><div className="range-labels"><span>1 km</span><span>25 km</span></div></section>
      <div className="filter-actions"><button className="text-link" onClick={() => setFilters(initialFilters)}><RotateCcw size={14}/> Limpar filtros</button><button className="button button-primary" onClick={applyFilters} disabled={loading}>{loading ? <><LoaderCircle size={16} className="spin"/> Procurando…</> : <>Ver {matchingPets.length} animais <ArrowRight size={16}/></>}</button></div>
    </main><BottomNav active="search" onSearch={() => navigate('search')} onHome={() => navigate('home')} onFavorites={() => navigate('results')}/></>}

    {screen === 'results' && <><Header back/><main className="page results-page"><Progress current={1}/><div className="results-heading"><div><span className="eyebrow">UM JEITINHO QUE COMBINA</span><h1 className="page-title">{matchingPets.length ? 'Olha quem está por aqui.' : 'Ainda não encontramos.'}</h1></div><button className="filter-open" onClick={() => navigate('filters')}><SlidersHorizontal size={16}/> Filtros</button></div><div className="results-meta"><span>{matchingPets.length} {matchingPets.length === 1 ? 'animal disponível' : 'animais disponíveis'}</span><span><MapPin size={13}/> {location}</span></div>{statusBanner}
      {matchingPets.length ? <div className="pet-grid">{matchingPets.map((pet) => <PetCard key={pet.id} pet={pet}/>)}</div> : <div className="empty-results"><div className="empty-icon"><PawPrint size={25}/></div><h2>Seu par pode estar logo ali.</h2><p>Tente ampliar a distância ou ajustar algumas preferências.</p><button className="button button-primary" onClick={() => { setFilters(initialFilters); flash('success', 'Preferências limpas. Veja todos os animais disponíveis.'); }}>Limpar filtros <RotateCcw size={15}/></button></div>}
    </main><BottomNav active="search" onSearch={() => navigate('search')} onHome={() => navigate('home')} onFavorites={() => navigate('results')}/></>}

    {screen === 'detail' && selectedPet && <><Header back/><main className="page detail-page"><Progress current={2}/><div className="detail-photo-wrap"><img src={petGallery[selectedPet.id][galleryIndex < 2 ? galleryIndex : 0]} alt={`${selectedPet.name}, ${selectedPet.age}`} className={videoPlaying ? 'video-image' : ''}/><button className={`favorite-button detail-favorite ${favorites.includes(selectedPet.id) ? 'is-favorite' : ''}`} onClick={() => toggleFavorite(selectedPet.id)} aria-label="Favoritar animal"><Heart size={19} fill={favorites.includes(selectedPet.id) ? 'currentColor' : 'none'}/></button><button className="gallery-arrow gallery-prev" onClick={() => { setGalleryIndex((galleryIndex + 2) % 3); setVideoPlaying(false); }} aria-label="Foto anterior"><ChevronLeft size={19}/></button>{galleryIndex === 2 ? <button className="video-play" onClick={() => setVideoPlaying(!videoPlaying)} aria-label={videoPlaying ? 'Pausar vídeo' : 'Reproduzir vídeo'}><Play size={19} fill="currentColor"/></button> : null}<button className="gallery-arrow gallery-next" onClick={() => { setGalleryIndex((galleryIndex + 1) % 3); setVideoPlaying(galleryIndex + 1 === 2); }} aria-label="Próxima mídia"><ChevronRight size={19}/></button><div className="gallery-dots"><span className={galleryIndex === 0 ? 'active' : ''}/><span className={galleryIndex === 1 ? 'active' : ''}/><span className={galleryIndex === 2 ? 'active' : ''}/></div><span className="gallery-count">{galleryIndex === 2 ? 'Vídeo demonstrativo' : `${galleryIndex + 1} / 2 fotos`}</span></div>
      <div className="detail-content"><div className="detail-title-row"><div><span className="eyebrow">CONHEÇA SEU NOVO AMIGO</span><h1 className="page-title">{selectedPet.name}<span className="detail-age">{selectedPet.age}</span></h1></div><span className="detail-distance"><MapPin size={14}/>{selectedPet.distance} km</span></div><div className="pet-traits"><span>{selectedPet.size}</span><span>{selectedPet.sex}</span><span>{selectedPet.breed}</span><span>{selectedPet.color}</span></div><div className="detail-description"><h2>Um pouco sobre {selectedPet.name}</h2><p>{selectedPet.description}</p></div><div className="match-note"><Sparkles size={17}/><span><strong>Um encontro promissor</strong><small>{selectedPet.name} está disponível para conhecer você na ONG.</small></span></div><div className="detail-actions"><button className="button button-primary button-wide" onClick={openVisitFlow}>Quero conhecer {selectedPet.name} <ArrowRight size={17}/></button><p><ShieldCheck size={14}/> Uma visita sem compromisso, no tempo de vocês.</p></div></div>
    </main></>}

    {screen === 'profile' && <><Header back/><main className="page profile-page"><Progress current={2}/><span className="eyebrow">SÓ MAIS UM PASSO</span><h1 className="page-title">Antes da visita,<br/><em>vamos nos conhecer?</em></h1><p className="page-lead">Essas informações ajudam a gente a preparar um encontro bom para você e {selectedPet?.name || 'seu novo amigo'}.</p>{statusBanner}
      <form className="form-stack profile-form" onSubmit={completeProfile} noValidate><label className="field" htmlFor="profile-name"><span>Nome completo <b>*</b></span><span className="input-wrap"><UserRound size={17}/><input id="profile-name" autoComplete="name" placeholder="Como podemos te chamar?" value={profile.name} onChange={(event) => setProfileField('name', event.target.value)}/></span></label><label className="field" htmlFor="profile-cpf"><span>CPF <b>*</b></span><span className="input-wrap"><ShieldCheck size={17}/><input id="profile-cpf" inputMode="numeric" placeholder="000.000.000-00" value={profile.cpf} onChange={(event) => setProfileField('cpf', event.target.value)}/></span></label><label className="field" htmlFor="profile-address"><span>Endereço <b>*</b></span><span className="input-wrap"><MapPin size={17}/><input id="profile-address" autoComplete="street-address" placeholder="Rua, número, bairro e cidade" value={profile.address} onChange={(event) => setProfileField('address', event.target.value)}/></span></label><SelectField id="profile-residence" label="Tipo de residência *" value={profile.residence || 'Selecione'} options={['Selecione','Casa','Apartamento','Cobertura','Área privativa']} onChange={(value) => setProfileField('residence', value === 'Selecione' ? '' : value)}/><label className="field" htmlFor="profile-routine"><span>Fale um pouco sobre sua rotina <b>*</b></span><textarea id="profile-routine" rows="3" placeholder="Como são seus dias? Quanto tempo fica em casa?" value={profile.routine} onChange={(event) => setProfileField('routine', event.target.value)}/></label><label className="field" htmlFor="profile-observation"><span>Observação <small>opcional</small></span><textarea id="profile-observation" rows="2" placeholder="Algo mais que gostaria de contar?" value={profile.observation} onChange={(event) => setProfileField('observation', event.target.value)}/></label><p className="field-hint"><ShieldCheck size={14}/> Seus dados ficam protegidos com a ONG.</p><button className="button button-primary button-wide" type="submit" disabled={loading}>{loading ? <><LoaderCircle size={17} className="spin"/> Salvando…</> : <>Continuar para o agendamento <ArrowRight size={17}/></>}</button></form>
    </main></>}

    {screen === 'confirmation' && <><Header/><main className="page confirmation-page"><Progress current={3}/><div className="confirmation-art"><div className="confirmation-check"><Check size={30}/></div><span className="confetti confetti-one"/><span className="confetti confetti-two"/><span className="confetti confetti-three"/><PawPrint className="confirmation-paw" size={27}/></div><span className="eyebrow">UM ENCONTRO ESTÁ MARCADO</span><h1 className="page-title">Que alegria,<br/><em>{profile.name ? profile.name.split(' ')[0] : 'Ana'}!</em></h1><p className="page-lead">{selectedPet?.name || 'Seu novo amigo'} mal pode esperar para conhecer você.</p>
      <section className="visit-card"><div className="visit-card-header"><span className="visit-mark"><CalendarDays size={18}/></span><div><small>SUA VISITA À ONG</small><strong>Vamos nos conhecer?</strong></div><CheckCircle2 size={19} className="visit-check"/></div><div className="visit-divider"/><div className="visit-details"><div><CalendarDays size={17}/><span><small>Data</small><strong>{currentAppointment?.date || visit.date}</strong></span></div><div><Clock3 size={17}/><span><small>Horário reservado</small><strong>{currentAppointment?.time || visit.time}</strong></span></div><div><MapPin size={17}/><span><small>Onde</small><strong>ONG Patas & Afeto</strong><small>{currentAppointment?.address || 'Rua das Acácias, 142 · Vila Mariana'}</small></span></div></div></section>
      <div className="email-confirmation"><Mail size={17}/><span>Enviaremos os detalhes para <strong>{currentAppointment?.email || email || 'ana@email.com'}</strong>.</span></div>{statusBanner}<button className="button button-primary button-wide" onClick={confirmVisit} disabled={loading}>{loading ? <><LoaderCircle size={16} className="spin"/> Enviando…</> : <><Send size={16}/> Enviar confirmação por email</>}</button><button className="button button-quiet button-wide" onClick={() => navigate('visits')}>Ver minhas visitas <CalendarDays size={16}/></button><p className="center-note">A equipe da Patas & Afeto espera por vocês. <Heart size={14}/></p>
    </main></>}

    {modal === 'location' && <div className="modal-backdrop" onClick={() => setModal('')}><section className="modal-card location-modal" role="dialog" aria-modal="true" aria-labelledby="location-title" onClick={(event) => event.stopPropagation()}><button className="icon-button modal-close" onClick={() => setModal('')} aria-label="Fechar"><X size={18}/></button><div className="modal-icon"><MapPin size={22}/></div><span className="eyebrow">MAIS PERTO, MAIS FÁCIL</span><h2 id="location-title">Podemos usar sua localização?</h2><p>Assim mostramos os animais disponíveis pertinho de você. Sua localização não será compartilhada.</p><button className="button button-primary button-wide" onClick={() => { setLocationChoice('allowed'); setLocation('Vila Mariana, SP'); setModal(''); flash('success', 'Localização ativada. Os animais próximos foram priorizados.'); }}>Permitir localização <MapPin size={16}/></button><button className="button button-quiet button-wide" onClick={() => { setLocationChoice('denied'); setModal(''); flash('success', 'Tudo bem. Você ainda pode explorar todos os animais.'); }}>Agora não</button></section></div>}
    {modal === 'about' && <div className="modal-backdrop" onClick={() => setModal('')}><section className="modal-card about-modal" role="dialog" aria-modal="true" aria-labelledby="about-title" onClick={(event) => event.stopPropagation()}><button className="icon-button modal-close" onClick={() => setModal('')} aria-label="Fechar"><X size={18}/></button><div className="modal-icon"><PawPrint size={22}/></div><span className="eyebrow">ONG DESDE 2016</span><h2 id="about-title">Patas & Afeto</h2><p>Somos uma ONG independente de São Paulo. Acolhemos, cuidamos e aproximamos animais resgatados de famílias com muito amor e responsabilidade.</p><div className="about-stats"><span><strong>430+</strong><small>adoções felizes</small></span><span><strong>8 anos</strong><small>de cuidado</small></span><span><strong>24</strong><small>focinhos esperando</small></span></div><p className="about-address"><MapPin size={15}/> Rua das Acácias, 142 · Vila Mariana</p></section></div>}
    {modal === 'inspector' && <div className="modal-backdrop inspector-backdrop" onClick={() => setModal('')}><section className="modal-card inspector-modal" role="dialog" aria-modal="true" aria-labelledby="inspector-title" onClick={(event) => event.stopPropagation()}><div className="inspector-header"><div><span className="eyebrow">DOCUMENTAÇÃO INTERATIVA</span><h2 id="inspector-title">Mapa do protótipo</h2></div><button className="icon-button" onClick={() => setModal('')} aria-label="Fechar"><X size={19}/></button></div><div className="inspector-tabs">{Object.keys(prototypeSpec).map((tab) => <button key={tab} className={inspectorTab === tab ? 'active' : ''} onClick={() => setInspectorTab(tab)}>{tab.replace('_', ' ')}</button>)}</div><div className="inspector-list">{prototypeSpec[inspectorTab].map((item, index) => <div className="inspector-item" key={index}><span className="inspector-index">{inspectorTab === 'screens' ? item[0] : String(index + 1).padStart(2, '0')}</span><div>{inspectorTab === 'screens' ? <><strong>{item[1]}</strong><p>{item[2]}</p></> : <p>{item}</p>}</div></div>)}</div><div className="inspector-current"><span className="live-dot"/> Tela atual: <strong>{screenNames[screen]}</strong></div></section></div>}
  </div>;
}

function BottomNav({ active, onHome, onSearch, onFavorites }) {
  return <nav className="bottom-nav" aria-label="Navegação principal"><button className={active === 'home' ? 'active' : ''} onClick={onHome}><House size={19}/><span>Início</span></button><button className={active === 'search' ? 'active' : ''} onClick={onSearch}><Search size={19}/><span>Encontrar</span></button><button onClick={onFavorites}><Heart size={19}/><span>Favoritos</span></button></nav>;
}

function ScheduleScreen({ Header, Progress, statusBanner, loading, selectedPet, selectedVisitDate, selectedVisitTime, onChooseDate, onChooseTime, onConfirm, goBack }) {
  const selectedDay = visitAvailability.find(({ date }) => date === selectedVisitDate) || visitAvailability[0];

  return <><Header back onBack={goBack}/><main className="page schedule-page"><Progress current={3}/><span className="eyebrow">VISITA À ONG PATAS & AFETO</span><h1 className="page-title">Escolha um dia<br/><em>para se conhecerem.</em></h1><p className="page-lead">Selecione uma das datas e horários disponíveis. A visita é gratuita e sem compromisso.</p>{statusBanner}
    <section className="schedule-section"><h2>Datas disponíveis</h2><div className="visit-date-grid">{visitAvailability.map((day) => <button key={day.date} type="button" className={`visit-date-choice ${selectedVisitDate === day.date ? 'selected' : ''}`} onClick={() => onChooseDate(day.date)} aria-pressed={selectedVisitDate === day.date}><span>{day.day}</span><strong>{day.dayNumber}</strong><small>{day.month}</small></button>)}</div></section>
    <section className="schedule-section"><div className="schedule-heading"><h2>Horários disponíveis</h2><span>{selectedDay.day}, {selectedDay.dayNumber} {selectedDay.month}</span></div><div className="time-choice-grid">{selectedDay.times.map((time) => <button key={time} type="button" className={`time-choice ${selectedVisitTime === time ? 'selected' : ''}`} onClick={() => onChooseTime(time)} aria-pressed={selectedVisitTime === time}><Clock3 size={15}/>{time}</button>)}</div></section>
    <div className="schedule-summary"><CalendarDays size={18}/><span><strong>{selectedPet?.name || 'Sua visita'}</strong><small>{selectedVisitTime ? `${selectedDay.label} às ${selectedVisitTime}` : 'Escolha um horário para continuar'}</small></span></div>
    <button className="button button-primary button-wide" onClick={onConfirm} disabled={loading}>{loading ? <><LoaderCircle size={17} className="spin"/> Reservando…</> : <>Confirmar visita <ArrowRight size={17}/></>}</button><p className="center-note"><ShieldCheck size={14}/> Enviaremos a confirmação para seu email.</p>
  </main></>;
}

function VisitsScreen({ Header, appointments, onHome, onSearch, onViewPet }) {
  return <><Header back onBack={onHome}/><main className="page visits-page"><span className="eyebrow">PATAS & AFETO · SUA AGENDA</span><div className="visits-title-row"><div><h1 className="page-title">Minhas visitas</h1><p className="page-lead">Seus encontros com os próximos melhores amigos.</p></div><span className="visits-count">{appointments.length}</span></div>
    {appointments.length ? <div className="scheduled-visits-list">{appointments.map((appointment) => {
      const pet = pets.find((item) => item.id === appointment.petId);
      return <article className="scheduled-visit" key={appointment.id}><img src={pet?.image || photos.luna} alt={appointment.petName}/><div className="scheduled-visit-content"><span className="visit-status"><CheckCircle2 size={13}/> Confirmada</span><h2>{appointment.petName}</h2><p><CalendarDays size={14}/>{appointment.date}</p><p><Clock3 size={14}/>{appointment.time}</p><p><MapPin size={14}/>ONG Patas & Afeto · Vila Mariana</p><button className="text-link" onClick={() => pet && onViewPet(pet)}>Ver perfil do animal <ArrowRight size={14}/></button></div></article>;
    })}</div> : <section className="visits-empty"><span className="visits-empty-icon"><CalendarDays size={24}/></span><h2>Nenhuma visita agendada ainda</h2><p>Quando você marcar um encontro, os detalhes aparecem aqui.</p><button className="button button-primary" onClick={onSearch}>Encontrar um animal <Search size={16}/></button></section>}
  </main></>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
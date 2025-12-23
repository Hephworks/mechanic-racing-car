import React, { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { User } from '@supabase/supabase-js';
import { FileText, Building2, User as UserIcon, LogOut, Briefcase, ChevronRight, Download, Upload, Plus, Settings, Trash2, BarChart3 } from 'lucide-react';

interface Resume {
    id: number;
    student_name: string;
    student_email: string;
    role_title: string;
    skills: string[];
    experience_years: number;
    resume_link: string;
    created_at: string;
    user_id?: string;
    click_count: number;
}

interface ProfileData {
    full_name: string;
    company: string;
    role: string;
    email: string;
    password?: string;
}

export function ResumeSection({ onBack }: { onBack: () => void }) {
    const [user, setUser] = useState<User | null>(null);
    const [userType, setUserType] = useState<'company' | 'candidate' | 'admin' | null>(null);
    const [loading, setLoading] = useState(true);

    // Views: 'selection' -> 'auth' -> 'dashboard' -> 'adminLogin'
    const [view, setView] = useState<'selection' | 'login' | 'register' | 'dashboard' | 'adminLogin'>('selection');
    const [authTarget, setAuthTarget] = useState<'company' | 'candidate'>('company');

    const [resumes, setResumes] = useState<Resume[]>([]);

    // Admin Settings
    const [expirationMonths, setExpirationMonths] = useState<number>(6);

    // Form States
    const [formData, setFormData] = useState<ProfileData>({
        full_name: '',
        company: '',
        role: '',
        email: '',
        password: ''
    });

    // Candidate Resume Upload State
    const [candidateResume, setCandidateResume] = useState<{
        role_title: string;
        experience_years: string;
        skills: string;
        file: File | null;
    }>({
        role_title: '',
        experience_years: '',
        skills: '',
        file: null
    });
    const [existingResume, setExistingResume] = useState<Resume | null>(null);

    const [error, setError] = useState<string | null>(null);
    const [successMessage, setSuccessMessage] = useState<string | null>(null);

    useEffect(() => {
        checkUser();
    }, []);

    useEffect(() => {
        if (user) {
            fetchUserTypeAndData();
        } else {
            setLoading(false);
        }
    }, [user]);

    const checkUser = async () => {
        const { data: { session } } = await supabase.auth.getSession();
        setUser(session?.user ?? null);
    };

    const fetchUserTypeAndData = async () => {
        if (!user) return;
        setLoading(true);

        const { data: profile, error } = await supabase
            .from('profiles')
            .select('user_type, full_name')
            .eq('id', user.id)
            .maybeSingle();

        // Default to company if profile missing or error
        let type: 'company' | 'candidate' | 'admin' = 'company';

        if (profile) {
            if (profile.user_type === 'candidate') type = 'candidate';
            if (profile.user_type === 'admin') type = 'admin';
        }

        // Force Admin for specific email
        if (user.email === 'contato@mechanicracing.com.br' && type !== 'admin') {
            type = 'admin';
            // Auto-promote to admin in DB so RLS works
            await supabase.from('profiles').upsert({
                id: user.id,
                email: user.email,
                user_type: 'admin',
                full_name: profile?.full_name || 'Administrador'
            });
        }

        if (!profile) {
            // Auto-heal: Create missing profile so RLS works
            const { error: createError } = await supabase.from('profiles').upsert([{
                id: user.id,
                user_type: type, // Use determined type (admin if email matches)
                full_name: user.user_metadata?.full_name || 'Usuário',
                email: user.email
            }]);
            if (createError) console.error('Error creating default profile:', createError);
        }

        setUserType(type);
        setView('dashboard');

        // Fetch Global Settings
        const { data: settings } = await supabase
            .from('system_settings')
            .select('value')
            .eq('key', 'resume_expiration_months')
            .single();

        if (settings) setExpirationMonths(parseInt(settings.value) || 6);

        if (type === 'company' || type === 'admin') {
            fetchResumes();
        } else {
            fetchMyResume(user.id);
        }
        setLoading(false);
    };

    const fetchResumes = async () => {
        const { data, error } = await supabase
            .from('resumes')
            .select('*')
            .order('created_at', { ascending: false });

        if (error) console.error('Error fetching resumes:', error);
        else setResumes(data || []);
    };

    const fetchMyResume = async (userId: string) => {
        const { data, error } = await supabase
            .from('resumes')
            .select('*')
            .eq('user_id', userId)
            .single();

        if (!error && data) {
            setExistingResume(data);
        }
    };

    const handleRegister = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);

        if (!formData.email || !formData.password || !formData.full_name) {
            setError('Preencha os campos obrigatórios.');
            setLoading(false);
            return;
        }

        if (authTarget === 'company' && (!formData.company || !formData.role)) {
            setError('Preencha todos os campos da empresa.');
            setLoading(false);
            return;
        }

        const metadata = {
            full_name: formData.full_name,
            user_type: authTarget,
            ...(authTarget === 'company' ? { company: formData.company, role: formData.role } : {})
        };

        const { data: authData, error: authError } = await supabase.auth.signUp({
            email: formData.email,
            password: formData.password,
            options: {
                data: metadata
            }
        });

        if (authError) {
            setError(authError.message);
            setLoading(false);
            return;
        }

        if (authData.user) {
            if (authData.session) {
                setUser(authData.user);
            } else {
                setSuccessMessage('Conta criada! Verifique seu email para confirmar.');
                setView('login');
            }
        }
        setLoading(false);
    };

    // ... existing helpers ...
    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setFormData({ ...formData, [e.target.name]: e.target.value });
    const handleCandidateInputChange = (e: React.ChangeEvent<HTMLInputElement>) => setCandidateResume({ ...candidateResume, [e.target.name]: e.target.value });
    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => { if (e.target.files && e.target.files[0]) setCandidateResume({ ...candidateResume, file: e.target.files[0] }); };

    const handleLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        setError(null);
        setLoading(true);
        const { data, error } = await supabase.auth.signInWithPassword({ email: formData.email, password: formData.password || '' });

        if (error) {
            // Admin auto-creation fallback
            const adminEmail = 'contato@mechanicracing.com.br';

            if (view === 'adminLogin' && formData.email === adminEmail) {
                const { data: signUpData, error: signUpError } = await supabase.auth.signUp({
                    email: formData.email,
                    password: formData.password || '',
                    options: { data: { full_name: 'Administrador', user_type: 'admin' } }
                });

                if (signUpError) {
                    if (signUpError.message.includes("already registered")) {
                        setError("Erro: Conta já existe. Se for o primeiro acesso, verifique seu email para confirmar.");
                    } else {
                        setError(`Erro ao criar admin: ${signUpError.message}`);
                    }
                } else if (signUpData.user) {
                    if (signUpData.session) {
                        setUser(signUpData.user);
                        setTimeout(() => fetchUserTypeAndData(), 1000);
                        return;
                    } else {
                        setSuccessMessage("Conta de administrador criada! Verifique seu email para confirmar o cadastro e liberar o acesso.");
                        setError(null);
                        setLoading(false);
                        return;
                    }
                }
            } else {
                setError(error.message === "Invalid login credentials" ? "Credenciais inválidas. Verifique senha ou email." : error.message);
            }
            setLoading(false);
        } else {
            setUser(data.user);
        }
    };

    const handleAdminLogin = async (e: React.FormEvent) => {
        e.preventDefault();
        if (formData.email !== 'contato@mechanicracing.com.br' || formData.password !== 'Mracing@2025') {
            setError('Acesso negado: Credenciais incorretas.');
            return;
        }
        await handleLogin(e);
    };

    const handleSubmitResume = async (e: React.FormEvent) => {
        e.preventDefault();
        if (!user) return;
        setLoading(true);
        setError(null);
        try {
            let resumeUrl = existingResume?.resume_link || '#';
            if (candidateResume.file) {
                const fileExt = candidateResume.file.name.split('.').pop();
                const fileName = `${Math.random().toString(36).substring(7)}.${fileExt}`;
                const filePath = `${user.id}/${fileName}`;
                const { error: uploadError } = await supabase.storage.from('resumes').upload(filePath, candidateResume.file);
                if (uploadError) throw uploadError;
                const { data: { publicUrl } } = supabase.storage.from('resumes').getPublicUrl(filePath);
                resumeUrl = publicUrl;
            }

            const profileData = await supabase.from('profiles').select('full_name').eq('id', user.id).single();

            const resumeData = {
                user_id: user.id,
                student_name: formData.full_name || profileData.data?.full_name || 'Candidato',
                student_email: user.email,
                role_title: candidateResume.role_title || existingResume?.role_title,
                experience_years: parseInt(candidateResume.experience_years) || existingResume?.experience_years || 0,
                skills: candidateResume.skills ? candidateResume.skills.split(',').map(s => s.trim()) : existingResume?.skills || [],
                resume_link: resumeUrl
            };
            if (existingResume) {
                const { error } = await supabase.from('resumes').update(resumeData).eq('id', existingResume.id);
                if (error) throw error;
            } else {
                const { error } = await supabase.from('resumes').insert([resumeData]);
                if (error) throw error;
            }
            setSuccessMessage('Currículo salvo com sucesso!');
            fetchMyResume(user.id);
        } catch (err: any) { setError(err.message || 'Erro ao salvar currículo.'); } finally { setLoading(false); }
    };

    const handleDeleteCandidacy = async () => {
        if (!user) return;

        if (window.confirm("ATENÇÃO: Deseja realmente apagar sua candidatura? Seus dados serão removidos permanentemente.")) {
            setLoading(true);
            try {
                const { error } = await supabase.from('resumes').delete().eq('user_id', user.id);

                if (error) {
                    alert("Erro ao excluir: " + error.message);
                } else {
                    setExistingResume(null);
                    setCandidateResume({ role_title: '', experience_years: '', skills: '', file: null });
                    alert("Candidatura apagada com sucesso.");
                }
            } catch (error: any) {
                alert("Erro inesperado: " + error.message);
            } finally {
                setLoading(false);
            }
        }
    };



    // Admin Actions
    const handleUpdateExpiration = async () => {
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        const { error } = await supabase
            .from('system_settings')
            .upsert({ key: 'resume_expiration_months', value: expirationMonths.toString() }, { onConflict: 'key' });

        if (error) setError('Erro ao atualizar configurações: ' + error.message);
        else {
            setSuccessMessage('Configuração atualizada com sucesso!');
            if (userType === 'company' || userType === 'admin') fetchResumes();
        }
        setLoading(false);
        setTimeout(() => setSuccessMessage(null), 3000);
    };

    const handleDeleteResume = async (id: number) => {
        if (!confirm('Tem certeza que deseja excluir este currículo?')) return;
        setLoading(true);
        setError(null);
        setSuccessMessage(null);
        const { error } = await supabase.from('resumes').delete().eq('id', id);
        if (error) setError('Erro ao excluir currículo: ' + error.message);
        else {
            setResumes(resumes.filter(r => r.id !== id));
            setSuccessMessage('Currículo excluído.');
        }
        setLoading(false);
        setTimeout(() => setSuccessMessage(null), 3000);
    };

    const handleDownloadClick = async (resume: Resume) => {
        // Increment click count
        const { error: rpcError } = await supabase.rpc('increment_resume_clicks', { resume_id: resume.id });
        if (rpcError) console.error('Error incrementing click count:', rpcError);

        setResumes(prevResumes =>
            prevResumes.map(r =>
                r.id === resume.id ? { ...r, click_count: (r.click_count || 0) + 1 } : r
            )
        );

        // Can open link
        if (resume.resume_link && resume.resume_link !== '#') {
            window.open(resume.resume_link, '_blank');
        }
    };

    const isExpired = (createdAt: string) => {
        const created = new Date(createdAt);
        const expires = new Date(created.setMonth(created.getMonth() + expirationMonths));
        return new Date() > expires;
    };

    const handleLogout = async () => {
        await supabase.auth.signOut();
        setUser(null);
        setUserType(null);
        setView('selection');
        setFormData({ full_name: '', company: '', role: '', email: '', password: '' });
        setExistingResume(null);
        setError(null);
        setSuccessMessage(null);
    };

    // Render Selection Screen
    if (!user && view === 'selection') {
        return (
            <div className="min-h-screen bg-neutral-900 pt-40 pb-12 px-6 flex items-center justify-center">
                <div className="container mx-auto max-w-4xl">
                    <div className="flex justify-between items-center mb-12 absolute top-40 left-6 right-6 lg:static lg:mb-12">
                        <button
                            onClick={onBack}
                            className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                        >
                            ← Voltar para o Site
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-20 lg:mt-0">
                        <div className="bg-neutral-800 border border-white/5 rounded-2xl p-8 hover:border-red-600 transition-all cursor-pointer group text-center"
                            onClick={() => { setAuthTarget('company'); setView('login'); }}>
                            <div className="bg-red-900/20 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <Briefcase size={40} className="text-red-500" />
                            </div>
                            <h2 className="text-2xl font-display uppercase italic mb-4">Quero Contratar</h2>
                            <p className="text-gray-400 text-sm">Sou representante de uma empresa ou equipe.</p>
                        </div>
                        <div className="bg-neutral-800 border border-white/5 rounded-2xl p-8 hover:border-red-600 transition-all cursor-pointer group text-center"
                            onClick={() => { setAuthTarget('candidate'); setView('login'); }}>
                            <div className="bg-blue-900/20 p-6 rounded-full w-24 h-24 mx-auto mb-6 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <UserIcon size={40} className="text-blue-500" />
                            </div>
                            <h2 className="text-2xl font-display uppercase italic mb-4">Quero Ser Contratado</h2>
                            <p className="text-gray-400 text-sm">Sou aluno e quero cadastrar meu currículo.</p>
                        </div>
                    </div>

                    <div className="mt-12 text-center">
                        <button
                            onClick={() => {
                                setView('adminLogin');
                                setFormData({ ...formData, email: 'contato@mechanicracing.com.br', password: '' });
                            }}
                            className="text-neutral-800 hover:text-red-600 font-bold text-xs font-mono uppercase tracking-widest transition-colors"
                        >
                            Admin
                        </button>
                    </div>
                </div>
            </div>
        );
    }

    if (loading && !user) {
        return (
            <div className="min-h-screen pt-40 flex items-center justify-center bg-black text-white">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-red-600"></div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-neutral-900 pt-40 pb-12 px-6">
            <div className="container mx-auto max-w-6xl">

                {/* Header Navigation */}
                <div className="flex justify-between items-center mb-12">
                    <button
                        onClick={() => user ? onBack() : setView('selection')}
                        className="flex items-center gap-2 text-gray-400 hover:text-white transition-colors"
                    >
                        ← {user ? 'Voltar para o Site' : 'Voltar'}
                    </button>

                    {user && (
                        <div className="flex items-center gap-6">
                            {userType === 'admin' && (
                                <span className="bg-red-600 text-white text-xs px-2 py-1 rounded uppercase font-bold tracking-wider">
                                    Painel Admin
                                </span>
                            )}
                            <button
                                onClick={handleLogout}
                                className="flex items-center gap-2 text-red-500 hover:text-red-400 font-bold uppercase text-sm tracking-wider"
                            >
                                <LogOut size={16} /> Logout
                            </button>
                        </div>
                    )}
                </div>

                {/* LOGGED IN VIEWS */}
                {user && view === 'dashboard' && (
                    <>
                        {/* ADMIN DASHBOARD */}
                        {userType === 'admin' && (
                            <div className="space-y-12">
                                {/* Config Section */}
                                <div className="bg-neutral-800 border border-white/10 p-8 rounded-2xl">
                                    <div className="flex items-center gap-4 mb-6">
                                        <Settings className="text-red-500" size={32} />
                                        <h2 className="text-2xl font-display uppercase italic">Configurações Gerais</h2>
                                    </div>
                                    <div className="flex items-end gap-4 max-w-md">
                                        <div className="flex-1 space-y-2">
                                            <label className="text-xs font-bold uppercase text-gray-500">Validade dos Currículos (Meses)</label>
                                            <input
                                                type="number"
                                                value={expirationMonths}
                                                onChange={(e) => setExpirationMonths(parseInt(e.target.value))}
                                                className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                                            />
                                        </div>
                                        <button
                                            onClick={handleUpdateExpiration}
                                            className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg transition-colors"
                                            disabled={loading}
                                        >
                                            {loading ? 'Salvando...' : 'Salvar'}
                                        </button>
                                    </div>
                                    {successMessage && <p className="text-green-500 text-sm mt-4">{successMessage}</p>}
                                    {error && <p className="text-red-500 text-sm mt-4">{error}</p>}
                                </div>

                                {/* Analytics & List */}
                                <div className="space-y-6">
                                    <h2 className="text-2xl font-display uppercase italic flex items-center gap-3">
                                        <BarChart3 className="text-red-500" />
                                        Gerenciamento de Candidaturas ({resumes.length})
                                    </h2>

                                    <div className="overflow-x-auto">
                                        <table className="w-full text-left border-collapse">
                                            <thead>
                                                <tr className="border-b border-white/10 text-xs text-gray-500 uppercase">
                                                    <th className="p-4">Candidato</th>
                                                    <th className="p-4">Cargo</th>
                                                    <th className="p-4">Cliques</th>
                                                    <th className="p-4">Data Cadastro</th>
                                                    <th className="p-4">Status</th>
                                                    <th className="p-4 text-right">Ações</th>
                                                </tr>
                                            </thead>
                                            <tbody className="text-sm">
                                                {resumes.map(resume => {
                                                    const expired = isExpired(resume.created_at);
                                                    return (
                                                        <tr key={resume.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                                                            <td className="p-4 font-bold text-white">{resume.student_name}</td>
                                                            <td className="p-4 text-gray-300">{resume.role_title}</td>
                                                            <td className="p-4 text-red-500 font-bold">{resume.click_count || 0}</td>
                                                            <td className="p-4 text-gray-400">{new Date(resume.created_at).toLocaleDateString()}</td>
                                                            <td className="p-4">
                                                                <span className={`px-2 py-1 rounded text-xs font-bold uppercase ${expired ? 'bg-red-900/30 text-red-500' : 'bg-green-900/30 text-green-500'}`}>
                                                                    {expired ? 'Expirado' : 'Ativo'}
                                                                </span>
                                                            </td>
                                                            <td className="p-4 text-right">
                                                                <button
                                                                    onClick={() => handleDeleteResume(resume.id)}
                                                                    className="text-gray-500 hover:text-red-500 transition-colors"
                                                                    title="Excluir"
                                                                    disabled={loading}
                                                                >
                                                                    <Trash2 size={18} />
                                                                </button>
                                                            </td>
                                                        </tr>
                                                    );
                                                })}
                                            </tbody>
                                        </table>
                                    </div>
                                </div>
                            </div>
                        )}

                        {/* COMPANY DASHBOARD */}
                        {userType === 'company' && (
                            <div className="space-y-8">
                                <div className="bg-gradient-to-r from-red-900/20 to-black border border-red-900/30 p-8 rounded-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <Briefcase size={120} />
                                    </div>
                                    <h2 className="text-3xl font-display uppercase italic mb-2">Banco de Talentos</h2>
                                    <p className="text-gray-400 max-w-2xl">
                                        Acesse currículos de profissionais formados pela nossa escola.
                                    </p>
                                </div>

                                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                    {resumes.filter(r => !isExpired(r.created_at)).map((resume) => (
                                        <div key={resume.id} className="bg-neutral-800/50 border border-white/5 p-6 rounded-xl hover:border-red-600/50 transition-all hover:-translate-y-1 group">
                                            <div className="flex justify-between items-start mb-4">
                                                <div>
                                                    <h3 className="text-xl font-bold font-display italic">{resume.student_name}</h3>
                                                    <p className="text-red-500 font-medium text-sm">{resume.role_title}</p>
                                                </div>
                                                <div className="bg-neutral-800 p-2 rounded-lg">
                                                    <UserIcon size={20} className="text-gray-400" />
                                                </div>
                                            </div>
                                            <div className="space-y-4 mb-6">
                                                <div className="flex items-center gap-2 text-sm text-gray-400">
                                                    <Briefcase size={14} />
                                                    <span>{resume.experience_years} anos de experiência</span>
                                                </div>
                                                <div className="flex flex-wrap gap-2">
                                                    {resume.skills?.map((skill, i) => (
                                                        <span key={i} className="text-xs bg-white/5 text-gray-300 px-2 py-1 rounded-full border border-white/10">{skill}</span>
                                                    ))}
                                                </div>
                                            </div>
                                            <button
                                                onClick={() => handleDownloadClick(resume)}
                                                disabled={!resume.resume_link || resume.resume_link === '#'}
                                                className={`w-full flex items-center justify-center gap-2 py-3 rounded-lg font-bold text-sm tracking-wider uppercase transition-all ${resume.resume_link && resume.resume_link !== '#'
                                                    ? 'bg-red-600 hover:bg-red-700 text-white shadow-lg shadow-red-900/20'
                                                    : 'bg-neutral-700 text-gray-500 cursor-not-allowed'
                                                    }`}
                                            >
                                                <Download size={16} />
                                                Download CV
                                            </button>
                                        </div>
                                    ))}
                                    {resumes.filter(r => !isExpired(r.created_at)).length === 0 && <p className="text-gray-500">Nenhum currículo ativo disponível.</p>}
                                </div>
                            </div>
                        )}

                        {/* CANDIDATE DASHBOARD */}
                        {userType === 'candidate' && (
                            <div className="max-w-2xl mx-auto space-y-8">
                                <div className="bg-gradient-to-r from-blue-900/20 to-black border border-blue-900/30 p-8 rounded-2xl relative overflow-hidden">
                                    <div className="absolute top-0 right-0 p-4 opacity-10">
                                        <UserIcon size={120} />
                                    </div>
                                    <h2 className="text-3xl font-display uppercase italic mb-2">Meu Currículo</h2>
                                    <p className="text-gray-400">Mantenha seus dados atualizados.</p>
                                </div>

                                {successMessage && (
                                    <div className="bg-green-500/10 border border-green-500/50 text-green-200 text-sm p-4 rounded-lg">
                                        {successMessage}
                                    </div>
                                )}
                                {error && (
                                    <div className="bg-red-500/10 border border-red-500/50 text-red-200 text-sm p-4 rounded-lg">
                                        {error}
                                    </div>
                                )}

                                <form onSubmit={handleSubmitResume} className="bg-neutral-800/50 border border-white/5 p-8 rounded-xl space-y-6">
                                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-gray-500">Cargo Pretendido</label>
                                            <input type="text" name="role_title" value={candidateResume.role_title || existingResume?.role_title || ''} onChange={handleCandidateInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                        </div>
                                        <div className="space-y-2">
                                            <label className="text-xs font-bold uppercase text-gray-500">Anos de Experiência</label>
                                            <input type="number" name="experience_years" value={candidateResume.experience_years || existingResume?.experience_years || ''} onChange={handleCandidateInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" />
                                        </div>
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-gray-500">Habilidades (separadas por vírgula)</label>
                                        <input type="text" name="skills" value={candidateResume.skills || (existingResume?.skills?.join(', ') || '')} onChange={handleCandidateInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" />
                                    </div>

                                    <div className="space-y-2">
                                        <label className="text-xs font-bold uppercase text-gray-500">Upload de Currículo (PDF)</label>
                                        <div className="border-2 border-dashed border-white/10 rounded-lg p-6 hover:border-red-500/50 transition-colors text-center cursor-pointer relative">
                                            <input type="file" accept=".pdf" onChange={handleFileChange} className="absolute inset-0 w-full h-full opacity-0 cursor-pointer" />
                                            <div className="pointer-events-none">
                                                <Upload className="mx-auto text-gray-400 mb-2" />
                                                <p className="text-sm text-gray-400">{candidateResume.file ? candidateResume.file.name : 'Clique ou arraste para enviar PDF'}</p>
                                            </div>
                                        </div>
                                        {existingResume?.resume_link && existingResume.resume_link !== '#' && (
                                            <p className="text-xs text-green-500 mt-2">Currículo atual cadastrado.</p>
                                        )}
                                    </div>

                                    <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider py-4 rounded-lg shadow-lg shadow-red-900/20 transition-all">
                                        {loading ? 'Salvando...' : 'Salvar Currículo'}
                                    </button>
                                </form>

                                {existingResume && (
                                    <div className="mt-8 pt-8 border-t border-white/5 text-center">
                                        <button
                                            type="button"
                                            onClick={handleDeleteCandidacy}
                                            className="text-gray-500 hover:text-red-500 text-sm font-bold uppercase tracking-widest transition-colors"
                                        >
                                            Apagar Candidatura
                                        </button>
                                    </div>
                                )}
                            </div>
                        )}
                    </>
                )}

                {/* ADMIN LOGIN */}
                {!user && view === 'adminLogin' && (
                    <div className="max-w-md mx-auto">
                        <div className="bg-neutral-800/80 backdrop-blur-sm border border-red-900/20 p-8 rounded-2xl shadow-2xl">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-display uppercase italic mb-2 text-red-500">Restricted Access</h2>
                                <p className="text-sm text-gray-500">Authorized Personnel Only</p>
                            </div>
                            {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 text-sm p-3 rounded-lg mb-6">{error}</div>}
                            {successMessage && <div className="bg-green-500/10 border border-green-500/50 text-green-200 text-sm p-3 rounded-lg mb-6">{successMessage}</div>}

                            <form onSubmit={handleAdminLogin} className="space-y-4">
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Email</label>
                                    <input
                                        type="email"
                                        name="email"
                                        value={formData.email}
                                        onChange={handleInputChange}
                                        className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors"
                                        required
                                        readOnly // Lock email field as requested? Or just pre-fill. Let's keep it editable but validated.
                                    />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Senha</label>
                                    <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                </div>
                                <button type="submit" disabled={loading} className="w-full bg-red-900 hover:bg-red-800 text-white font-bold uppercase tracking-wider py-4 rounded-lg mt-6 shadow-lg shadow-red-900/20 transition-all">
                                    {loading ? 'Verifying...' : 'Authenticate'}
                                </button>
                            </form>
                            <div className="mt-6 text-center">
                                <button onClick={() => { setView('selection'); setError(null); }} className="text-xs text-gray-500 hover:text-gray-300">
                                    Cancelar
                                </button>
                            </div>
                        </div>
                    </div>
                )}

                {/* AUTH FORMS (Selection made) */}
                {!user && (view === 'login' || view === 'register') && (
                    <div className="max-w-md mx-auto">
                        <div className="bg-neutral-800/80 backdrop-blur-sm border border-white/10 p-8 rounded-2xl shadow-2xl">
                            <div className="text-center mb-8">
                                <h2 className="text-2xl font-display uppercase italic mb-2">
                                    {authTarget === 'company' ? 'Área da Empresa' : 'Área do Candidato'}
                                </h2>
                                <p className="text-sm text-gray-400">
                                    {view === 'login' ? 'Faça login para continuar.' : 'Crie sua conta para começar.'}
                                </p>
                            </div>
                            {error && <div className="bg-red-500/10 border border-red-500/50 text-red-200 text-sm p-3 rounded-lg mb-6">{error}</div>}
                            {successMessage && <div className="bg-green-500/10 border border-green-500/50 text-green-200 text-sm p-3 rounded-lg mb-6">{successMessage}</div>}

                            <form onSubmit={view === 'login' ? handleLogin : handleRegister} className="space-y-4">
                                {view === 'register' && (
                                    <>
                                        <div className="space-y-1">
                                            <label className="text-xs font-bold uppercase text-gray-500">Nome Completo</label>
                                            <input type="text" name="full_name" value={formData.full_name} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                        </div>
                                        {authTarget === 'company' && (
                                            <div className="grid grid-cols-2 gap-4">
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold uppercase text-gray-500">Empresa</label>
                                                    <input type="text" name="company" value={formData.company} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                                </div>
                                                <div className="space-y-1">
                                                    <label className="text-xs font-bold uppercase text-gray-500">Cargo</label>
                                                    <input type="text" name="role" value={formData.role} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                                </div>
                                            </div>
                                        )}
                                    </>
                                )}
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Email</label>
                                    <input type="email" name="email" value={formData.email} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                </div>
                                <div className="space-y-1">
                                    <label className="text-xs font-bold uppercase text-gray-500">Senha</label>
                                    <input type="password" name="password" value={formData.password} onChange={handleInputChange} className="w-full bg-neutral-900 border border-white/10 rounded-lg p-3 text-white focus:outline-none focus:border-red-600 transition-colors" required />
                                </div>
                                <button type="submit" disabled={loading} className="w-full bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider py-4 rounded-lg mt-6 shadow-lg shadow-red-900/20 transition-all hover:scale-[1.02] disabled:opacity-50">
                                    {loading ? 'Processando...' : (view === 'login' ? 'Entrar' : 'Cadastrar')}
                                </button>
                            </form>
                            <div className="mt-6 text-center space-y-2">
                                <button onClick={() => { setError(null); setView(view === 'login' ? 'register' : 'login'); }} className="block w-full text-sm text-gray-400 hover:text-white underline decoration-gray-600 underline-offset-4">
                                    {view === 'login' ? 'Criar conta' : 'Já tenho conta'}
                                </button>
                                <button onClick={() => { setView('selection'); setError(null); }} className="block w-full text-xs text-gray-500 hover:text-gray-300">
                                    Alterar tipo de acesso
                                </button>
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </div>
    );
}

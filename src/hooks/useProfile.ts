import { useState, useEffect } from 'react';
import { supabase } from '../services/supabase';
import { useAuth } from './useAuth';

export interface ProfileData {
  id: string;
  name: string;
  avatar: string;
  bio: string;
  website: string;
  about: string;
  location: string;
  phone: string;
  email: string;
  headline: string;
  occupation: string;
  company: string;
  profile_visibility: 'public' | 'connections' | 'private';
  profile_completion_percentage: number;
  created_at: string;
  updated_at: string;
  stats?: {
    profile_views_last_30_days: number;
    total_connections: number;
    skills_count: number;
    endorsements_count: number;
    profile_completion: number;
  };
}

export interface ExperienceData {
  id: string;
  position: string;
  company: string;
  employment_type: 'full-time' | 'part-time' | 'contract' | 'freelance' | 'internship' | 'volunteer';
  location: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  description: string;
}

export interface EducationData {
  id: string;
  degree: string;
  institution: string;
  field_of_study: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  grade: string;
  description: string;
}

export interface CertificationData {
  id: string;
  name: string;
  issuing_organization: string;
  issue_date: string;
  expiration_date: string | null;
  credential_id: string;
  credential_url: string;
  description: string;
}

export interface ProjectData {
  id: string;
  name: string;
  description: string;
  start_date: string;
  end_date: string | null;
  is_current: boolean;
  project_url: string;
  associated_with: string;
}

export interface SkillData {
  id: string;
  name: string;
  level: 'beginner' | 'intermediate' | 'advanced' | 'expert';
  category: 'technical' | 'soft' | 'language' | 'tool' | 'framework' | 'other';
  years_of_experience: number;
  is_endorsed: boolean;
  endorsements_count?: number;
}

export interface CourseData {
  id: string;
  name: string;
  institution: string;
  completion_date: string | null;
  certificate_url: string;
  duration_hours: number;
  description: string;
}

export interface LanguageData {
  id: string;
  language: string;
  proficiency: 'elementary' | 'limited_working' | 'professional_working' | 'full_professional' | 'native';
}

export interface ServiceData {
  id: string;
  title: string;
  description: string;
  price: number;
  currency: string;
  duration_hours: number;
  is_active: boolean;
}

export const useProfile = (userId?: string) => {
  const { user } = useAuth();
  const targetUserId = userId || user?.id;
  
  const [profile, setProfile] = useState<ProfileData | null>(null);
  const [experience, setExperience] = useState<ExperienceData[]>([]);
  const [education, setEducation] = useState<EducationData[]>([]);
  const [certifications, setCertifications] = useState<CertificationData[]>([]);
  const [projects, setProjects] = useState<ProjectData[]>([]);
  const [skills, setSkills] = useState<SkillData[]>([]);
  const [courses, setCourses] = useState<CourseData[]>([]);
  const [languages, setLanguages] = useState<LanguageData[]>([]);
  const [services, setServices] = useState<ServiceData[]>([]);
  
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  // Carregar dados do perfil
  const fetchProfile = async () => {
    if (!targetUserId) return;
    
    try {
      setLoading(true);
      setError(null);

      // Buscar dados básicos do perfil
      const { data: profileData, error: profileError } = await supabase
        .from('complete_profile')
        .select('*')
        .eq('id', targetUserId)
        .single();

      if (profileError) throw profileError;
      setProfile(profileData);

      // Buscar experiência
      const { data: expData, error: expError } = await supabase
        .from('profile_experience')
        .select('*')
        .eq('user_id', targetUserId)
        .order('start_date', { ascending: false });

      if (expError) throw expError;
      setExperience(expData || []);

      // Buscar educação
      const { data: eduData, error: eduError } = await supabase
        .from('profile_education')
        .select('*')
        .eq('user_id', targetUserId)
        .order('start_date', { ascending: false });

      if (eduError) throw eduError;
      setEducation(eduData || []);

      // Buscar certificações
      const { data: certData, error: certError } = await supabase
        .from('profile_certifications')
        .select('*')
        .eq('user_id', targetUserId)
        .order('issue_date', { ascending: false });

      if (certError) throw certError;
      setCertifications(certData || []);

      // Buscar projetos
      const { data: projData, error: projError } = await supabase
        .from('profile_projects')
        .select('*')
        .eq('user_id', targetUserId)
        .order('start_date', { ascending: false });

      if (projError) throw projError;
      setProjects(projData || []);

      // Buscar habilidades com contagem de endorsements
      const { data: skillsData, error: skillsError } = await supabase
        .from('profile_skills')
        .select(`
          *,
          endorsements_count:skill_endorsements(count)
        `)
        .eq('user_id', targetUserId)
        .order('name');

      if (skillsError) throw skillsError;
      setSkills(skillsData || []);

      // Buscar cursos
      const { data: coursesData, error: coursesError } = await supabase
        .from('profile_courses')
        .select('*')
        .eq('user_id', targetUserId)
        .order('completion_date', { ascending: false });

      if (coursesError) throw coursesError;
      setCourses(coursesData || []);

      // Buscar idiomas
      const { data: langData, error: langError } = await supabase
        .from('profile_languages')
        .select('*')
        .eq('user_id', targetUserId)
        .order('language');

      if (langError) throw langError;
      setLanguages(langData || []);

      // Buscar serviços (apenas se for o próprio usuário ou perfil público)
      if (targetUserId === user?.id || profileData?.profile_visibility === 'public') {
        const { data: servicesData, error: servicesError } = await supabase
          .from('profile_services')
          .select('*')
          .eq('user_id', targetUserId)
          .eq('is_active', true)
          .order('title');

        if (servicesError) throw servicesError;
        setServices(servicesData || []);
      }

      // Registrar visualização do perfil (se não for o próprio usuário)
      if (targetUserId !== user?.id && user?.id) {
        await supabase.rpc('register_profile_view', {
          profile_uuid: targetUserId,
          viewer_uuid: user.id
        });
      }

    } catch (err: any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  // Atualizar perfil básico
  const updateProfile = async (updates: Partial<ProfileData>) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('users')
        .update(updates)
        .eq('id', user.id);

      if (error) throw error;

      // Recalcular porcentagem de completude
      const { data: completion } = await supabase.rpc('calculate_profile_completion', {
        user_uuid: user.id
      });

      await supabase
        .from('users')
        .update({ profile_completion_percentage: completion })
        .eq('id', user.id);

      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // CRUD para experiência
  const addExperience = async (data: Omit<ExperienceData, 'id'>) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('profile_experience')
        .insert({ ...data, user_id: user.id });

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const updateExperience = async (id: string, updates: Partial<ExperienceData>) => {
    try {
      const { error } = await supabase
        .from('profile_experience')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteExperience = async (id: string) => {
    try {
      const { error } = await supabase
        .from('profile_experience')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // CRUD para educação
  const addEducation = async (data: Omit<EducationData, 'id'>) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('profile_education')
        .insert({ ...data, user_id: user.id });

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const updateEducation = async (id: string, updates: Partial<EducationData>) => {
    try {
      const { error } = await supabase
        .from('profile_education')
        .update(updates)
        .eq('id', id);

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteEducation = async (id: string) => {
    try {
      const { error } = await supabase
        .from('profile_education')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // CRUD para habilidades
  const addSkill = async (data: Omit<SkillData, 'id' | 'is_endorsed' | 'endorsements_count'>) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('profile_skills')
        .insert({ ...data, user_id: user.id });

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  const deleteSkill = async (id: string) => {
    try {
      const { error } = await supabase
        .from('profile_skills')
        .delete()
        .eq('id', id);

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  // Endorse skill
  const endorseSkill = async (skillId: string) => {
    if (!user?.id) return;

    try {
      const { error } = await supabase
        .from('skill_endorsements')
        .insert({
          skill_id: skillId,
          endorser_id: user.id
        });

      if (error) throw error;
      await fetchProfile();
    } catch (err: any) {
      setError(err.message);
    }
  };

  useEffect(() => {
    if (targetUserId) {
      fetchProfile();
    }
  }, [targetUserId]);

  return {
    profile,
    experience,
    education,
    certifications,
    projects,
    skills,
    courses,
    languages,
    services,
    loading,
    error,
    // Profile methods
    updateProfile,
    refreshProfile: fetchProfile,
    // Experience methods
    addExperience,
    updateExperience,
    deleteExperience,
    // Education methods
    addEducation,
    updateEducation,
    deleteEducation,
    // Skills methods
    addSkill,
    deleteSkill,
    endorseSkill,
  };
};
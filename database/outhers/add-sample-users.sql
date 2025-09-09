-- ADICIONAR USUÁRIOS DE EXEMPLO PARA A FUNCIONALIDADE "QUEM SEGUIR"

-- ==================================================================
-- CRIAR USUÁRIOS DE EXEMPLO
-- ==================================================================

INSERT INTO public.users (id, name, email, avatar, occupation, company) VALUES 
    ('22222222-2222-2222-2222-222222222222', 'Ana Silva', 'ana.silva@exemplo.com', 'https://ui-avatars.com/api/?name=Ana+Silva&background=ed8936&color=fff', 'Desenvolvedora Frontend', 'Google'),
    ('33333333-3333-3333-3333-333333333333', 'Carlos Santos', 'carlos.santos@exemplo.com', 'https://ui-avatars.com/api/?name=Carlos+Santos&background=319795&color=fff', 'Desenvolvedor Backend', 'Microsoft'),
    ('44444444-4444-4444-4444-444444444444', 'Maria Oliveira', 'maria.oliveira@exemplo.com', 'https://ui-avatars.com/api/?name=Maria+Oliveira&background=805ad5&color=fff', 'UI/UX Designer', 'Figma'),
    ('55555555-5555-5555-5555-555555555555', 'João Pedro', 'joao.pedro@exemplo.com', 'https://ui-avatars.com/api/?name=João+Pedro&background=38b2ac&color=fff', 'Desenvolvedor Full Stack', 'Netflix'),
    ('66666666-6666-6666-6666-666666666666', 'Laura Costa', 'laura.costa@exemplo.com', 'https://ui-avatars.com/api/?name=Laura+Costa&background=d53f8c&color=fff', 'Product Manager', 'Stripe'),
    ('77777777-7777-7777-7777-777777777777', 'Rafael Lima', 'rafael.lima@exemplo.com', 'https://ui-avatars.com/api/?name=Rafael+Lima&background=3182ce&color=fff', 'DevOps Engineer', 'AWS'),
    ('88888888-8888-8888-8888-888888888888', 'Beatriz Ferreira', 'beatriz.ferreira@exemplo.com', 'https://ui-avatars.com/api/?name=Beatriz+Ferreira&background=f56500&color=fff', 'Data Scientist', 'Meta'),
    ('99999999-9999-9999-9999-999999999999', 'Diego Rodrigues', 'diego.rodrigues@exemplo.com', 'https://ui-avatars.com/api/?name=Diego+Rodrigues&background=38a169&color=fff', 'Mobile Developer', 'Spotify')
ON CONFLICT (id) DO NOTHING;

-- ==================================================================
-- ADICIONAR ALGUNS POSTS PARA OS USUÁRIOS DE EXEMPLO
-- ==================================================================

INSERT INTO public.posts (user_id, content) VALUES 
    ('22222222-2222-2222-2222-222222222222', 'Acabei de lançar um novo projeto em React! Muito animada para compartilhar com vocês 🚀'),
    ('33333333-3333-3333-3333-333333333333', 'Estudando arquitetura de microserviços. Alguma dica de boas práticas?'),
    ('44444444-4444-4444-4444-444444444444', 'O processo de design thinking é fundamental para criar produtos incríveis! 🎨'),
    ('55555555-5555-5555-5555-555555555555', 'Full stack life: manhã no frontend, tarde no backend, noite debugando 😅'),
    ('66666666-6666-6666-6666-666666666666', 'Como vocês medem o sucesso de um produto? Compartilhem suas métricas favoritas!'),
    ('77777777-7777-7777-7777-777777777777', 'Automatizando deploy com GitHub Actions. A produtividade aumentou 300%! ⚡'),
    ('88888888-8888-8888-8888-888888888888', 'Machine Learning está transformando como entendemos dados. Que era incrível! 📊'),
    ('99999999-9999-9999-9999-999999999999', 'React Native vs Flutter: qual a opinião de vocês para 2025? 📱')
ON CONFLICT DO NOTHING;

-- ==================================================================
-- VERIFICAR USUÁRIOS CRIADOS
-- ==================================================================
SELECT 'Usuários de exemplo criados:' as info;
SELECT id, name, occupation, company FROM public.users 
WHERE id IN (
    '22222222-2222-2222-2222-222222222222',
    '33333333-3333-3333-3333-333333333333',
    '44444444-4444-4444-4444-444444444444',
    '55555555-5555-5555-5555-555555555555',
    '66666666-6666-6666-6666-666666666666',
    '77777777-7777-7777-7777-777777777777',
    '88888888-8888-8888-8888-888888888888',
    '99999999-9999-9999-9999-999999999999'
);

SELECT 'Posts de exemplo criados:' as info;
SELECT p.content, u.name as author 
FROM public.posts p 
JOIN public.users u ON p.user_id = u.id 
WHERE p.user_id IN (
    '22222222-2222-2222-2222-222222222222',
    '33333333-3333-3333-3333-333333333333',
    '44444444-4444-4444-4444-444444444444',
    '55555555-5555-5555-5555-555555555555',
    '66666666-6666-6666-6666-666666666666',
    '77777777-7777-7777-7777-777777777777',
    '88888888-8888-8888-8888-888888888888',
    '99999999-9999-9999-9999-999999999999'
);

SELECT 'Agora a seção "Quem seguir" mostrará usuários reais do banco!' as status;
-- FIX: Parar o loop do welcome modal marcando usuário como completo

-- ==================================================================
-- MARCAR USUÁRIO ATUAL COMO JÁ TENDO COMPLETADO O TOUR
-- ==================================================================

UPDATE public.users 
SET 
    occupation = COALESCE(occupation, 'Desenvolvedor'),
    company = COALESCE(company, 'Empresa')
WHERE id = '0fa86ce2-00ac-46a1-a605-5202928c33ef';

-- ==================================================================
-- VERIFICAR SE FOI ATUALIZADO
-- ==================================================================
SELECT 'Usuário atualizado:' as info;
SELECT id, name, occupation, company 
FROM public.users 
WHERE id = '0fa86ce2-00ac-46a1-a605-5202928c33ef';

SELECT 'Agora o modal de boas-vindas não deve mais aparecer!' as status;
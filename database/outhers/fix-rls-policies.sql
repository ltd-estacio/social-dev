-- FIX: Infinite recursion in conversation_participants RLS policy
-- The issue is that the policy for conversation_participants references itself

-- ==================================================================
-- DROP PROBLEMATIC POLICIES
-- ==================================================================
DROP POLICY IF EXISTS "Users can view participants of their conversations" ON public.conversation_participants;
DROP POLICY IF EXISTS "Users can add participants to conversations they participate" ON public.conversation_participants;

-- ==================================================================
-- CREATE FIXED POLICIES FOR CONVERSATION_PARTICIPANTS
-- ==================================================================

-- Allow users to view participants of conversations they are part of
-- Use a simpler approach without self-referencing
CREATE POLICY "Users can view participants of their conversations" ON public.conversation_participants 
FOR SELECT USING (
  user_id = auth.uid() OR 
  EXISTS (
    SELECT 1 FROM public.conversations c 
    WHERE c.id = conversation_participants.conversation_id 
    AND c.created_by = auth.uid()
  )
);

-- Allow users to add participants (simplified)
CREATE POLICY "Users can add participants to conversations" ON public.conversation_participants 
FOR INSERT WITH CHECK (
  auth.uid() = user_id OR 
  EXISTS (
    SELECT 1 FROM public.conversations c 
    WHERE c.id = conversation_participants.conversation_id 
    AND c.created_by = auth.uid()
  )
);

-- Allow users to update their own participation
CREATE POLICY "Users can update their participation" ON public.conversation_participants 
FOR UPDATE USING (auth.uid() = user_id);

-- Allow users to delete their own participation (leave conversation)
CREATE POLICY "Users can delete their participation" ON public.conversation_participants 
FOR DELETE USING (auth.uid() = user_id);

-- ==================================================================
-- ALSO FIX CONVERSATIONS POLICY TO BE MORE DIRECT
-- ==================================================================
DROP POLICY IF EXISTS "Users can view their conversations" ON public.conversations;

CREATE POLICY "Users can view their conversations" ON public.conversations 
FOR SELECT USING (
  created_by = auth.uid() OR
  id IN (
    SELECT conversation_id FROM public.conversation_participants 
    WHERE user_id = auth.uid()
  )
);

-- ==================================================================
-- SUCCESS MESSAGE
-- ==================================================================
SELECT 'RLS policies fixed! The infinite recursion issue should be resolved.' as status;
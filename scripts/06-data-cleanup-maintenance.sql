-- Add maintenance functions
CREATE OR REPLACE FUNCTION delete_old_exam_results(days_old INTEGER DEFAULT 365)
RETURNS INTEGER AS $$
DECLARE
  deleted_count INTEGER;
BEGIN
  DELETE FROM exam_results
  WHERE exam_date < NOW() - INTERVAL '1 day' * days_old;
  
  GET DIAGNOSTICS deleted_count = ROW_COUNT;
  RETURN deleted_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION cleanup_orphaned_pdfs()
RETURNS INTEGER AS $$
DECLARE
  cleaned_count INTEGER;
BEGIN
  DELETE FROM user_pdfs
  WHERE id NOT IN (
    SELECT DISTINCT pdf_id FROM question_sets WHERE pdf_id IS NOT NULL
  );
  
  GET DIAGNOSTICS cleaned_count = ROW_COUNT;
  RETURN cleaned_count;
END;
$$ LANGUAGE plpgsql SECURITY DEFINER;

CREATE OR REPLACE FUNCTION export_user_data(user_uuid UUID)
RETURNS TABLE (
  data_type TEXT,
  data_count INTEGER,
  export_date TIMESTAMP WITH TIME ZONE
) AS $$
SELECT 
  'question_sets' as data_type,
  COUNT(*)::INTEGER,
  NOW()
FROM question_sets WHERE user_id = user_uuid
UNION ALL
SELECT 
  'exam_results' as data_type,
  COUNT(*)::INTEGER,
  NOW()
FROM exam_results WHERE user_id = user_uuid
UNION ALL
SELECT 
  'user_pdfs' as data_type,
  COUNT(*)::INTEGER,
  NOW()
FROM user_pdfs WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER;

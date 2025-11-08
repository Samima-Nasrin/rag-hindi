-- Add helper functions for statistics
CREATE OR REPLACE FUNCTION get_user_exam_count(user_uuid UUID)
RETURNS INTEGER AS $$
SELECT COUNT(*)::INTEGER FROM exam_results WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_user_average_score(user_uuid UUID)
RETURNS NUMERIC AS $$
SELECT COALESCE(AVG(percentage), 0) FROM exam_results WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_user_highest_score(user_uuid UUID)
RETURNS NUMERIC AS $$
SELECT COALESCE(MAX(percentage), 0) FROM exam_results WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_user_total_questions_generated(user_uuid UUID)
RETURNS INTEGER AS $$
SELECT COALESCE(SUM(total_questions), 0)::INTEGER FROM question_sets WHERE user_id = user_uuid;
$$ LANGUAGE SQL SECURITY DEFINER;

CREATE OR REPLACE FUNCTION get_user_question_sets_stats(user_uuid UUID)
RETURNS TABLE (
  set_id BIGINT,
  pdf_name TEXT,
  total_questions INTEGER,
  exams_taken INTEGER,
  creation_date TIMESTAMP WITH TIME ZONE
) AS $$
SELECT 
  qs.id,
  qs.pdf_name,
  qs.total_questions,
  COUNT(er.id)::INTEGER,
  qs.created_at
FROM question_sets qs
LEFT JOIN exam_results er ON qs.id = er.question_set_id
WHERE qs.user_id = user_uuid
GROUP BY qs.id, qs.pdf_name, qs.total_questions, qs.created_at;
$$ LANGUAGE SQL SECURITY DEFINER;

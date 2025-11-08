-- Create views for dashboard statistics
CREATE OR REPLACE VIEW user_dashboard_stats AS
SELECT 
  er.user_id,
  COUNT(DISTINCT qs.id)::INTEGER as total_question_sets,
  COUNT(DISTINCT er.id)::INTEGER as total_exams_taken,
  COALESCE(AVG(er.percentage), 0)::NUMERIC as average_score,
  COALESCE(MAX(er.percentage), 0)::NUMERIC as highest_score,
  COALESCE(MIN(er.percentage), 0)::NUMERIC as lowest_score,
  COALESCE(SUM(qs.total_questions), 0)::INTEGER as total_questions_generated,
  MAX(er.exam_date) as last_exam_date,
  COUNT(CASE WHEN er.grade = 'A+' THEN 1 END)::INTEGER as count_a_plus,
  COUNT(CASE WHEN er.grade = 'A' THEN 1 END)::INTEGER as count_a,
  COUNT(CASE WHEN er.grade = 'B+' THEN 1 END)::INTEGER as count_b_plus,
  COUNT(CASE WHEN er.grade = 'B' THEN 1 END)::INTEGER as count_b
FROM exam_results er
LEFT JOIN question_sets qs ON er.question_set_id = qs.id
GROUP BY er.user_id;

CREATE OR REPLACE VIEW recent_exam_activity AS
SELECT 
  er.id,
  er.user_id,
  er.student_name,
  er.exam_date,
  er.total_marks,
  er.marks_obtained,
  er.percentage,
  er.grade,
  er.time_taken,
  qs.pdf_name,
  qs.total_questions
FROM exam_results er
LEFT JOIN question_sets qs ON er.question_set_id = qs.id
ORDER BY er.exam_date DESC;

CREATE OR REPLACE VIEW question_set_usage_stats AS
SELECT 
  qs.id,
  qs.user_id,
  qs.pdf_name,
  qs.total_questions,
  qs.created_at,
  COUNT(er.id)::INTEGER as times_used,
  COALESCE(AVG(er.percentage), 0)::NUMERIC as avg_score_for_this_set,
  COALESCE(MAX(er.percentage), 0)::NUMERIC as best_score_for_this_set,
  COALESCE(MIN(er.percentage), 0)::NUMERIC as worst_score_for_this_set
FROM question_sets qs
LEFT JOIN exam_results er ON qs.id = er.question_set_id
GROUP BY qs.id, qs.user_id, qs.pdf_name, qs.total_questions, qs.created_at;

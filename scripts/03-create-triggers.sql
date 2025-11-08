-- Create trigger to auto-update timestamps
CREATE OR REPLACE FUNCTION update_question_sets_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_question_sets_timestamp_trigger ON question_sets;
CREATE TRIGGER update_question_sets_timestamp_trigger
BEFORE UPDATE ON question_sets
FOR EACH ROW
EXECUTE FUNCTION update_question_sets_timestamp();

CREATE OR REPLACE FUNCTION update_exam_results_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_exam_results_timestamp_trigger ON exam_results;
CREATE TRIGGER update_exam_results_timestamp_trigger
BEFORE UPDATE ON exam_results
FOR EACH ROW
EXECUTE FUNCTION update_exam_results_timestamp();

CREATE OR REPLACE FUNCTION update_user_pdfs_timestamp()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = NOW();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS update_user_pdfs_timestamp_trigger ON user_pdfs;
CREATE TRIGGER update_user_pdfs_timestamp_trigger
BEFORE UPDATE ON user_pdfs
FOR EACH ROW
EXECUTE FUNCTION update_user_pdfs_timestamp();

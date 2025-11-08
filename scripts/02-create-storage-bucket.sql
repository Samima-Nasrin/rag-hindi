-- Create storage bucket for user PDFs
INSERT INTO storage.buckets (id, name, public)
VALUES ('user-pdfs', 'user-pdfs', false)
ON CONFLICT (id) DO NOTHING;

-- Storage policies for user_pdfs bucket
CREATE POLICY "Users can upload their own PDFs"
  ON storage.objects FOR INSERT
  WITH CHECK (bucket_id = 'user-pdfs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can view their own PDFs"
  ON storage.objects FOR SELECT
  USING (bucket_id = 'user-pdfs' AND auth.uid()::text = (storage.foldername(name))[1]);

CREATE POLICY "Users can delete their own PDFs"
  ON storage.objects FOR DELETE
  USING (bucket_id = 'user-pdfs' AND auth.uid()::text = (storage.foldername(name))[1]);

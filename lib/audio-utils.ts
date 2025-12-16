export const validateAudioFile = async (fileUrl: string): Promise<{ valid: boolean; error?: string }> => {
    try {

      const fullUrl = fileUrl.startsWith('/') ? `${process.env.NEXTAUTH_URL || 'http://localhost:3000'}${fileUrl}` : fileUrl;
      
      const response = await fetch(fullUrl, { method: 'HEAD' });
      
      if (!response.ok) {
        return { valid: false, error: `فایل یافت نشد (${response.status})` };
      }
      
      const contentType = response.headers.get('content-type');
      if (!contentType?.includes('audio/')) {
        return { valid: false, error: 'فرمت فایل صوتی معتبر نیست' };
      }
      
      return { valid: true };
    } catch (error) {
      return { valid: false, error: 'خطا در بررسی فایل' };
    }
  };
  
  export const getAudioDuration = (fileUrl: string): Promise<number> => {
    return new Promise((resolve) => {
      const audio = new Audio();
      audio.src = fileUrl;
      audio.addEventListener('loadedmetadata', () => {
        resolve(audio.duration);
      });
      audio.addEventListener('error', () => {
        resolve(0);
      });
    });
  };
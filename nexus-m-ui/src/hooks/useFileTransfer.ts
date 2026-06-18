import { useState } from 'react';

export const useFileTransfer = () => {
  const [isDownloading, setIsDownloading] = useState(false);

  const downloadLogFile = async (fileId: string) => {
    setIsDownloading(true);
    try {
      const response = await fetch(`http://localhost:8000/api/v1/exfiltration/files`);
      if (response.ok) {
        console.log(`[+] Fichero ${fileId} listo para descarga.`);
      }
    } catch (error) {
      console.error("Error en transferencia:", error);
    } finally {
      setIsDownloading(false);
    }
  };

  return { downloadLogFile, isDownloading };
};
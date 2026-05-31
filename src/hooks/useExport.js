import html2canvas from 'html2canvas';
import { saveAs } from 'file-saver';

export function useExport() {
  const exportElementAsPng = async (element, fileName = 'mev-export.png') => {
    if (!element) throw new Error('Element introuvable pour export');
    const canvas = await html2canvas(element, { backgroundColor: '#FFFDF8', scale: 2 });
    canvas.toBlob((blob) => {
      if (blob) saveAs(blob, fileName);
    });
  };

  return { exportElementAsPng };
}

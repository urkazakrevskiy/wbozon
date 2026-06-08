import { useCallback, useState } from 'react';
import { Upload, FileText } from 'lucide-react';

interface DropZoneProps {
  onFile: (text: string, filename: string) => void;
}

export default function DropZone({ onFile }: DropZoneProps) {
  const [dragging, setDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const readFile = useCallback((file: File) => {
    if (!file.name.endsWith('.csv')) {
      setError('Please upload a .csv file.');
      return;
    }
    setError(null);
    const reader = new FileReader();
    reader.onload = e => {
      onFile(e.target?.result as string, file.name);
    };
    reader.readAsText(file);
  }, [onFile]);

  const onDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragging(false);
    const file = e.dataTransfer.files[0];
    if (file) readFile(file);
  }, [readFile]);

  const onInputChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) readFile(file);
  }, [readFile]);

  return (
    <div className="flex flex-col items-center justify-center gap-4 w-full">
      <label
        onDragOver={e => { e.preventDefault(); setDragging(true); }}
        onDragLeave={() => setDragging(false)}
        onDrop={onDrop}
        className={`
          flex flex-col items-center justify-center gap-3 w-full max-w-xl
          border-2 border-dashed rounded-xl px-8 py-12 cursor-pointer
          transition-colors duration-150
          ${dragging
            ? 'border-sky-400 bg-sky-900/20'
            : 'border-slate-600 bg-slate-800/50 hover:border-slate-500 hover:bg-slate-800'
          }
        `}
      >
        <div className={`p-4 rounded-full ${dragging ? 'bg-sky-900/40' : 'bg-slate-700'}`}>
          {dragging
            ? <FileText size={28} className="text-sky-400" />
            : <Upload size={28} className="text-slate-400" />
          }
        </div>
        <div className="text-center">
          <p className="text-slate-200 font-medium">
            {dragging ? 'Drop your CSV here' : 'Drag & drop your CSV file'}
          </p>
          <p className="text-slate-500 text-sm mt-1">or click to browse</p>
        </div>
        <div className="text-xs text-slate-600 text-center">
          Expected columns: <span className="text-slate-400 font-mono">Product_Name, My_Price, Competitor_Price</span>
        </div>
        <input
          type="file"
          accept=".csv"
          className="hidden"
          onChange={onInputChange}
        />
      </label>
      {error && (
        <p className="text-red-400 text-sm">{error}</p>
      )}
    </div>
  );
}

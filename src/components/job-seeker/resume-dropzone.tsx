// 3rd party
import { Upload } from "lucide-react";

interface ResumeDropzoneProps {
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  isPending?: boolean;
  fileName?: string;
}

export function ResumeDropzone({
  onChange,
  isPending,
  fileName,
}: ResumeDropzoneProps) {
  return (
    <div className="relative border-2 border-dashed rounded-xl h-40 flex items-center justify-center">
      <input
        type="file"
        accept=".pdf,.txt,.docx"
        onChange={onChange}
        disabled={isPending}
        className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
      />
      <div className="flex flex-col items-center p-4 text-center">
        <Upload className="text-3xl text-primary" aria-hidden="true" />
        <p className="text-sm font-medium mt-2">
          {fileName || "Drag and drop or click to select a file"}
        </p>
        <p className="text-sm text-gray-500 mt-1">
          Supported formats: PDF, TXT, DOCX (Max 5MB)
        </p>
      </div>
    </div>
  );
}

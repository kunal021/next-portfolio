import Link from "next/link";
import { FileText } from "lucide-react";

function Button() {
  return (
    <Link
      href="https://drive.google.com/file/d/1ot4zbnPUHNc25x1zyalw5K3Uzr_MazfF/view?usp=drive_link"
      target="_blank"
      rel="noopener noreferrer"
    >
      <button
        id="cvbtn"
        className="group w-full sm:w-auto flex items-center justify-center gap-2 rounded-2xl border-2 border-dashed border-foreground/30 px-6 py-3 font-semibold uppercase text-sm tracking-wide transition-all duration-300 hover:translate-x-[-4px] hover:translate-y-[-4px] hover:rounded-md active:translate-x-0 active:translate-y-0 active:rounded-2xl active:shadow-none"
        style={{ ["--hover-color" as string]: "#d97706" }}
        onMouseEnter={(e) => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.boxShadow = "4px 4px 0px #d97706";
          btn.style.borderColor = "#d97706";
          btn.style.color = "#d97706";
        }}
        onMouseLeave={(e) => {
          const btn = e.currentTarget as HTMLButtonElement;
          btn.style.boxShadow = "";
          btn.style.borderColor = "";
          btn.style.color = "";
        }}
      >
        <FileText className="h-4 w-4 transition-transform duration-300 group-hover:rotate-12" />
        Resume
      </button>
    </Link>
  );
}

export default Button;

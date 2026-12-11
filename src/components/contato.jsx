import { useState } from "react";
import GithubIcon from "../assets/icons/github.svg?react";
import LinkedinIcon from "../assets/icons/linkedin.svg?react";
import MailIcon from "../assets/icons/mail.svg?react";
import WhatsappIcon from "../assets/icons/whatsapp.svg?react";

function Contato({ t }) {
  const [copiado, setCopiado] = useState(false);

  function copiarEmail() {
    navigator.clipboard.writeText("levidias2007@gmail.com");
    setCopiado(true);
    setTimeout(() => setCopiado(false), 2000);
  }

  return (
    <section
      id="contact"
      className="relative min-h-screen bg-gray-200 dark:bg-slate-900 px-6 py-10"
    >
      <div>
        <h1 className="text-4xl font-light text-center mb-5 dark:text-slate-300 ">
          {t.contact.title}
        </h1>
        <p className="text-gray-600 dark:text-slate-400 max-w-xl mx-auto mb-12 mt-12 text-left">
          {t.contact.text}
        </p>
        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-sm mx-auto mb-5">
                <button
          type="button"
          onClick={copiarEmail}
          className="flex flex-col items-center justify-center w-full px-6 py-3 border rounded-lg hover:bg-gray-100 transition border-gray-300 hover:dark:bg-slate-800 dark:border-slate-950 cursor-pointer"
        >
          <span className="flex items-center">
            <MailIcon className="text-black dark:text-white" />
            <span className="ml-2 text-black dark:text-white">levidias2007@gmail.com</span>
          </span>
          <span className={`text-xs mt-1 ${copiado ? "text-green-600 dark:text-green-400" : "text-gray-500"}`}>
            {copiado ? t.contact.copied : t.contact.copyEmail}
          </span>
        </button>
        </div>

        <div className="flex flex-col sm:flex-row justify-center gap-4 max-w-sm mx-auto">
          <a
            href="https://www.linkedin.com/in/lev%C3%AD-dias/"
            target="_blank"
            className="flex items-center justify-center px-6 py-3 border rounded-lg hover:bg-gray-100 transition  border-gray-300 hover:dark:bg-slate-800 dark:border-slate-950"
          >
            <LinkedinIcon className="w-6 h-6 text-[#0A66C2]" />
          </a>

          <a
            href="https://github.com/leviszz"
            target="_blank"
            className="flex items-center justify-center px-6 py-3 border rounded-lg hover:bg-gray-100 transition  border-gray-300 hover:dark:bg-slate-800 dark:border-slate-950"
          >
            <GithubIcon className="w-6 h-6 stroke-black dark:text-white dark:stroke-white overflow-visible" />
          </a>
        </div>
      </div>
    </section>
  );
}
export default Contato;

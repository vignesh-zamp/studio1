import { LoginForm } from "@/components/auth/login-form";

const languages = [
  { name: 'English', checked: true },
  { name: 'Español' },
  { name: '한국어' },
  { name: '日本語' },
  { name: 'Português' },
  { name: '简体中文' },
  { name: 'Français' },
  { name: 'Italiano' },
  { name: 'Русский' },
  { name: 'Deutsch' },
  { name: '繁體中文' },
];

export default function LoginPage() {
  return (
    <div className="bg-black text-white min-h-screen font-body p-8 flex flex-col">
      <header className="flex justify-between items-start">
        <div className="text-white">
          <h1 className="text-3xl font-bold">Bloomberg</h1>
          <p className="text-lg">ANYWHERE</p>
        </div>
        <div className="text-2xl font-semibold tracking-widest">
          LOGIN
        </div>
      </header>

      <main className="flex-1 grid grid-cols-2 gap-16 mt-8">
        <div className="space-y-8">
          <LoginForm />
        </div>

        <div className="pt-4">
          <p className="text-sm mb-4">Select Language for Analytics and Communication Functions:</p>
          <div className="grid grid-cols-3 gap-x-8 gap-y-2 text-sm">
            {languages.map(lang => (
              <div key={lang.name} className="flex items-center">
                {lang.checked && <span className="text-primary mr-2">✓</span>}
                <span className={lang.checked ? 'text-white' : 'text-neutral-400'}>{lang.name}</span>
              </div>
            ))}
          </div>

          <div className="mt-8 text-sm">
            <p>To customize your News language experience</p>
            <p>type LANG &lt;GO&gt; after login.</p>
          </div>
        </div>
      </main>

      <footer className="text-neutral-500 text-xs space-y-4">
        <div>
          <span>S/N 520215-0</span> | <span>SID 7712552-2</span> | <span>Version 09 Aug 18</span> | <span>Netid N117</span>
        </div>
        <p className="text-[10px] leading-relaxed">
          The BLOOMBERG TERMINAL service and data products are owned and distributed by Bloomberg Finance L.P. (BFLP) except in the following jurisdictions where
          they are distributed by affiliates as noted: Argentina, China and Japan (Bloomberg L.P.); Australia, New Zealand and certain jurisdictions in the Pacific islands
          (Bloomberg Australia Pty Ltd); Bermuda (Bloomberg Bermuda Limited); India (Bloomberg Data Services (India) Private Limited); Korea (Bloomberg Korea
          Limited); and Singapore and the jurisdictions serviced by Bloomberg's Singapore office (Bloomberg Finance Singapore L.P.). Bloomberg L.P. (BLP) provides BFLP
          and its subsidiaries with global marketing and operational support and service. BFLP and BLP believe the information herein came from reliable sources, but do
          not guarantee its accuracy. No information or opinions herein constitutes a solicitation of the purchase or sale of securities or commodities.
        </p>
      </footer>
    </div>
  );
}

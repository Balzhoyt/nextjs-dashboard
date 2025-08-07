import { GlobeAltIcon } from '@heroicons/react/24/outline';
// Update the import path if necessary, for example:
import { lusitana } from './fonts';
// Or, if you have a fonts.ts file in the same directory, use the relative path above.
// If the file does not exist, create 'fonts.ts' in '/home/balzhoyt-zorin/Proyectos/nextjs-dashboard/app/ui/' and export 'lusitana' from it.

export default function AcmeLogo() {
  return (
    <div
      className={`${lusitana.className} flex flex-row items-center leading-none text-white`}
    >
      <GlobeAltIcon className="h-12 w-12 rotate-[15deg]" />
      <p className="text-[44px]">Acme</p>
    </div>
  );
}

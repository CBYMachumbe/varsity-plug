// Server component — React 19 handles <script> in server components correctly (no warning)
export function ThemeScript({ nonce }: { nonce?: string }) {
  const script = `(function(){try{var d=document.documentElement,c=d.classList,e=localStorage.getItem('theme');if(e==='dark'||(e!=='light'&&window.matchMedia('(prefers-color-scheme: dark)').matches)){c.remove('light');c.add('dark');d.style.colorScheme='dark';}else{c.remove('dark');c.add('light');d.style.colorScheme='light';}}catch(e){}})()`;
  return <script nonce={nonce} dangerouslySetInnerHTML={{ __html: script }} />;
}

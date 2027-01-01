import '@fontsource/anton';
import '@fontsource/space-grotesk/400.css';
import '@fontsource/space-grotesk/700.css';
import './grid.css';
import './globals.css';
import '@fontsource/cairo/400.css';
import '@fontsource/cairo/700.css';
export const metadata = { title: 'Alaa Moula | Portfolio', description: 'Personal portfolio of an IT Student and Developer' };
const theme = `let t;try{t=localStorage.getItem('theme')}catch(e){}document.documentElement.dataset.theme=t||(matchMedia('(prefers-color-scheme: dark)').matches?'dark':'light')`;
export default function Layout({ children }) {
  return <html lang="en" suppressHydrationWarning><head><script dangerouslySetInnerHTML={{ __html: theme }} /></head><body>{children}</body></html>;
}

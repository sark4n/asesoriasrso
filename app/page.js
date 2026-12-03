import HomePage from './components/HomePage';
import { pageMetadata } from './lib/site';
export const metadata = pageMetadata({ title: 'Software y ERP a medida para pymes en Chile | RSO', description: 'Software, ERP e integraciones para pymes en Chile. Experiencia en un ERP industrial implementado y en un producto propio para Windows. Conversemos sobre tu operación.', path: '/' });
export default function Home() { return <HomePage />; }

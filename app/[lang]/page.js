import Home from '../components/Home';
import { languages } from '../languages';

export default function LanguageHome({ params }) {
  return <Home c={languages[params.lang]} />;
}

import Button from '../components/ui/Button';
import { useTitle } from '../hooks';

export default function NotFound() {
  useTitle('Page not found');
  return <div className="confirm wrap narrow"><h1>This door is closed</h1><p>The page you asked for does not exist.</p><Button to="/" variant="dark">Return home</Button></div>;
}

import ArtistDashboard from './ArtistDashboard';
import CollectorDashboard from './CollectorDashboard';

export default function Dashboard() {
  const role = localStorage.getItem('userRole') || 'collector';
  return role === 'artist' ? <ArtistDashboard /> : <CollectorDashboard />;
}
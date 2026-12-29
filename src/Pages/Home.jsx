import { Link } from 'react-router-dom';

export default function Home() {
  return (
    <div>
      <h1>מדריך טיולים</h1>
      <p>ברוכים הבאים! כאן תוכלו לגלות אתרים מומלצים ברחבי הארץ.</p>
      <Link to="/sites">לרשימת האתרים</Link>
    </div>
  );
}
import Link from 'next/link'
import React from 'react'
import '../components/BarreHome.css'; // Import CSS standard

const BarreHome = () => {
    return (
      <header className="navbar"> {/* Supprimez styles. */}
        <h1 className="logo">Portfolio <span>H.G</span></h1>
        <Link href="#" className="cvButton">
          Télécharger CV
        </Link>
      </header>
    );
};
  
export default BarreHome;
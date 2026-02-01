import React from 'react'
import Header from '../components/Header'
import Banner from '../components/Banner'
import Collections from '../components/Collections'
import Footer from '../components/Footer'
import { Gents,Ladies } from '../../data'  
import WomenCollection from '../components/WomenCollection'

const MainPage = () => {
  const [gentsFashion, setGentsFashion] = React.useState(Gents);
  const [ladiesFashion, setLadiesFashion] = React.useState(Ladies);

  console.log(gentsFashion);
  
  return (
    <div>   
        <Header />
        <Banner />
        <Collections  gentsFashion={gentsFashion} />
        <WomenCollection ladiesFashion={ladiesFashion} />
        <Footer />      

    </div>
  )
}

export default MainPage

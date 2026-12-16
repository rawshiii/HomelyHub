import React, { useState } from 'react'
import Modal from "./Modal"

const PropertyImg = ({images}) => {
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleShowAllPhotos = () =>{
        setIsModalOpen(true)
    }

    const handleCloseModal =()=>{
        setIsModalOpen(false)
    }

    // //Static Images
    // const images = [
    //     {url: "/assets/property2.webp"},
    //     {url:"/assets/property3.webp"},
    //     {url:"/assets/property4.webp"},
    //     {url:"/assets/property5.webp"},
    //     {url:"/assets/property3.webp"},
    //     {url:"/assets/property3.webp"},
    //     {url:"/assets/property3.webp"}
    // ]


  if (!images || images.length === 0) {
    return null;
  }

  return (
    <>
    <div className='property-img-container'>
        <div className='img-item'>
            <img src={images[0]?.url} 
            className='images' 
            style={{borderTopLeftRadius:"10px", borderBottomLeftRadius:"10px"}}
            alt='property-1'
            />

        </div>

        <div>
            <img className='images' src={(images[1] || images[0])?.url} alt='property'/>
        </div>
         <div>
            <img className='images' src={(images[2] || images[0])?.url} alt='property'/>
        </div>
         <div>
            <img className='images' src={(images[3] || images[0])?.url} alt='property'/>
        </div>
      
      <div >
        <img className='images' src={(images[4] || images[5] || images[0])?.url} 
        style={{borderBottomRightRadius:"10px"}}
        alt='property'
        />
        <button className='similar-photos' onClick={handleShowAllPhotos}>
            <span className='material-symbols-outlined'>photo_library</span>

        </button>

      </div>
    </div>

    <div className='similar-photos-container'></div>
    {isModalOpen && <Modal images={images} onClose={handleCloseModal}/>}
    </>
  )
}

export default PropertyImg
 
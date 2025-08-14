import React from 'react'
import img from '../../assets/404notfound.jpg'
export default function Notfound() {
  return (
    <div className='d-flex justify-content-center align-items-center '>
    <img className='' style={{ width:"75%",objectFit:"cover" }}src={img} alt="" />
</div>
  )
}

import React from 'react'

const Card = (props) => {
  console.log(props.user);
  return (
    <div className='child'>
        <img src='https://images.unsplash.com/photo-1503023345310-bd7c1de61c7d?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxzZWFyY2h8Mnx8bWFufGVufDB8fDB8fHww&w=1000&q=80' alt='profile' />
        <h1>{props.user || 'Md Shahjad'}</h1>
        <p> I Am A Full Stack Web Developer</p>
    </div>
  )
}

export default Card
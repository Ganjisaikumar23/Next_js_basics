import mystyle from './styles.module.css'
import Image from 'next/image'
import women from '../../../public/images.jpg'

const page = () => {
  return (
    <>
     <div>
        <h1 className={mystyle.apple}>welcome to react js</h1>
    </div>

<div>
    <h1 className={mystyle.apple2}>welcome to next class for learning wenderfull technolongy </h1>
</div>
<Image src={women}/>

    </>

   
  )
}

export default page
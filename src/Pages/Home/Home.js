import {  useState } from 'react'
import Profile from "../../assets/profile.jpg"
import img1 from "../../assets/Post Images/img1.jpg"
import img2 from "../../assets/Post Images/img2.jpg"
import img5 from "../../assets/Post Images/img5.jpg"


import DPimg1 from "../../assets/DP/img1.jpg"
import DPimg2 from "../../assets/DP/img2.jpg"
import DPimg5 from "../../assets/DP/img5.jpg"

import cover from "../../assets/Info-Dp/img-3.jpg"

import Cover1 from "../../assets/Friends-Cover/cover-1.jpg"
import Cover2 from "../../assets/Friends-Cover/cover-2.jpg"
import Cover5 from "../../assets/Friends-Cover/cover-5.jpg"
import Cover7 from "../../assets/Friends-Cover/cover-7.jpg"
import Cover8 from "../../assets/Friends-Cover/cover-8.jpg"

import Uimg1 from "../../assets/User-post/img1.jpg"
import Uimg2 from "../../assets/User-post/img2.jpg"
import Uimg3 from "../../assets/User-post/img3.jpg"


import "../Home/Home.css"

import Left from "../../Components/LeftSide/Left"
import Middle from "../../Components/MiddleSide/Middle"
import Right from '../../Components/RightSide/Right'
import Nav from '../../Components/Navigation/Nav'
import moment from 'moment/moment'

const Home = ({setFriendsProfile}) => {
  
    const [posts,setPosts] = useState(
        [
          {
            id:1,
            username:"Vishal",
            profilepicture:DPimg1,
            img:img1,
            datetime:moment("20260107", "YYYYMMDD").fromNow(),
            body:"My 1st Post, Have A Good Day Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro ipsum laborum necessitatibus ex doloragnam ea?",
            like: 44,
            comment:3,
            unFilledLike:true,
            coverpicture:Cover1,
            userid:"@vishal01",
            ModelCountryName:"USA",
            ModelJobName:"Java Developer",
            ModelJoinedDate:"Joined in 2019-02-28",
            followers:1478
          },
          {
            id:2,
            username:"Devansh",
            profilepicture:DPimg2,
            img:img2,
            datetime:moment("20260105", "YYYYMMDD").fromNow(),
            body:"My 2st Post, Have A Bad Day Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro ipsum laborum necessitatibus ex dolor reiciendis, consequuntur placeat repellat magnam ea?",
            like: 84,
            comment:3,
            coverpicture:Cover2,
            userid:"@devansh20",
            ModelCountryName:"Australia",
            ModelJobName:"Cyber Security",
            ModelJoinedDate:"Joined in 2018-01-17",
            followers:1730
          },
          {
            id:4,
            username:"Jayesh",
            profilepicture:Profile,
            img:Uimg1,
            datetime:moment("20251220", "YYYYMMDD").fromNow(),
            body:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia illum provident consequuntur reprehenderit tenetur, molestiae quae blanditiis rem placeat! Eligendi, qui quia quibusdam dolore molestiae veniam neque fuga explicabo illum?",
            like: 22,
            comment:3,
            coverpicture:cover,
            userid:"@Jayesh37",
            ModelCountryName:"India",
            ModelJobName:"Web Developer",
            ModelJoinedDate:"Joined in 2023-08-12",
            followers:5000
          },
          {
            id:6,
            username:"Jayesh",
            profilepicture:Profile,
            img:Uimg2,
            datetime:moment("20260108", "YYYYMMDD").fromNow(),
            body:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia illum provident consequuntur reprehenderit tenetur, molestiae quae blanditiis rem placeat! Eligendi, qui quia quibusdam dolore molestiae veniam neque fuga explicabo illum?",
            like: 84,
            comment:3,
            coverpicture:cover,
            userid:"@jayesh37",
            ModelCountryName:"India",
            ModelJobName:"Web Developer",
            ModelJoinedDate:"Joined in 2023-08-12",
            followers:5000
          },
          {
            id:7,
            username:"Kenny",
            profilepicture:DPimg5,
            img:img5,
            datetime:moment("20260104", "YYYYMMDD").fromNow(),
            body:"My 5st Post, Have A Awesome Day Lorem ipsum dolor sit, amet consectetur adipisicing elit. Porro ipsum laborum necessitatibus ex",
            like: 30,
            comment:3,
            coverpicture:Cover7,
            userid:"@kenny80",
            ModelCountryName:"South Africa",
            ModelJobName:"Full Stack Web Developer in Twitter",
            ModelJoinedDate:"Joined in 2020-08-09",
            followers:626
          },
          {
            id:8,
            username:"Jayesh",
            profilepicture:Profile,
            img:Uimg3,
            datetime:moment("20251220", "YYYYMMDD").fromNow(),
            body:"Lorem ipsum dolor sit amet consectetur adipisicing elit. Officia illum provident consequuntur reprehenderit tenetur, molestiae quae blanditiis rem placeat! Eligendi, qui quia quibusdam dolore molestiae veniam neque fuga explicabo illum?",
            like: 340,
            comment:3,
            coverpicture:Cover8,
            userid:"@jayesh37",
            ModelCountryName:"India",
            ModelJobName:"Web Developer",
            ModelJoinedDate:"Joined in 2023-08-12",
            followers:5000

          },
        ]
      )

      const [body,setBody] =useState("")
      const [importFile,setImportFile] =useState("")
      

      const handleSubmit =(e)=>{
        e.preventDefault()
        
        
        const id =posts.length ? posts[posts.length -1].id +1 :1
        const username="Jayesh"
        const profilepicture=Profile
        const datetime=moment.utc(new Date(), 'yyyy/MM/dd kk:mm:ss').local().startOf('seconds').fromNow()
        const img =images ? {img:URL.createObjectURL(images)} : null
        
        const obj ={id:id,
                   profilepicture:profilepicture,
                   username:username,
                   datetime:datetime,
                   img:img && (img.img),
                   body:body,
                   like:0,
                   comment:0
                  }

        

        const insert =[...posts,obj]
        setPosts(insert)
        setBody("")
        setImages(null)

      }
   
   const [search,setSearch] =useState("")

    
  const [following,setFollowing] =useState("")
        
  const [showMenu,setShowMenu] =useState(false)
  const [images,setImages] =  useState(null)

  return (
    <div className='interface'>
        <Nav search={search} setSearch={setSearch} showMenu={showMenu} setShowMenu={setShowMenu} />
    <div className="home">
        <Left />

        <Middle handleSubmit={handleSubmit} body ={body} setBody ={setBody} importFile ={importFile} setImportFile ={setImportFile} posts={posts} setPosts={setPosts} search={search} setFriendsProfile={setFriendsProfile} images={images} setImages={setImages} />

        <Right showMenu={showMenu} setShowMenu={setShowMenu} following={following} setFollowing={setFollowing} />
    </div>

    </div>
  )
}

export default Home
import axios from 'axios'
import React, { useEffect,useState } from 'react'
import { Link } from 'react-router'
import placeholder from '../../assets/default-profile.png'
import LoadingScreen from '../LoadingScreen/LoadingScreen'



export default function Home() {
  const [loading, setLoading] = useState(true);
  const [postList, setpostList] = useState([])
  useEffect(()=>
  {getallPosts()},[])
  async function getallPosts() {
    try {
      let { data } = await axios.get(
        `https://linked-posts.routemisr.com/posts?limit=50?`,
        { headers: { token: localStorage.getItem("token") } }
      );

      if (data.message === "success") {
        setpostList(data.posts);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false); 
    }
  }
   
  if (loading) {
    return <LoadingScreen/>
  }
  return (<div className='w-3/4 mx-auto shadow-md bg-gray-200 rounded-md '>
   {postList.map((post)=>{
    let {_id,body,image,user:{name,photo},createdAt,comments} =post
    return  <div  key={_id} className='cardItem  my-5 p-5 rounded-3xl border-b border-gray-500 '>
      
<div className='cardItem-avater'>
<div className="flex items-center gap-4">
  <img className="w-10 h-10 rounded-full" src={photo} alt=""/>
  <div className="font-medium dark:text-white">
      <div>{name}</div>
      <div className="text-sm text-gray-500 dark:text-gray-400">{new Date(createdAt).toLocaleDateString()}   {new Date(createdAt).toLocaleTimeString()}</div>
  </div>
</div>
    </div>
    <p className='text-gray-500 py-2'>{body}</p>
    {image && <img   src={image} className="w-full rounded-3xl h-100 object-cover"  alt={body}/>}
    <div className='cardFooter mt-2'>
    <div className='flex justify-between '>
      <p>{comments.length}</p>
      <Link  to={'/postdetails/'+{_id} }
      className='text-blue-500'>see post details</Link>
       
    </div>
 
    <div className='bg-gray-400 rounded-2xl p-5 my-3'>
      <div className='cardItem-avater'>
<div class="flex items-center gap-4">
<img onError={(e)=>{e.target.src=placeholder}} class="w-10 h-10 rounded-full" src={post.comments[0].commentCreator.photo} alt=""/>
  <div class="font-medium dark:text-white">
      <div>{post.comments[0].commentCreator.name}</div>
      <div class="text-sm text-gray-500 dark:text-gray-400">{new Date( comments[0].createdAt).toLocaleDateString()}   {new Date( comments[0].createdAt).toLocaleTimeString()}</div>
  </div>
</div>
    </div>
    <h3>{comments[0].content}</h3>
    </div>
    
    </div>
  </div>
   })}
  </div>
    
  )
}



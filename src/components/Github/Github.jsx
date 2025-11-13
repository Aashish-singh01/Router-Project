import React, { useEffect, useState } from "react";
import { useLoaderData } from "react-router-dom";

function Github() {
  const data = useLoaderData()
  // const [data, setdata] = useState([])
  // useEffect(() =>{
  //   fetch('https://api.github.com/users/Aashish-singh01')
  //   .then(Response => Response.json())
  //   .then(data => {
  //     console.log(data);
  //     setdata(data)
  //   })
  // },[])
  return (
    <div className="text-center m-4 bg-gray-600 text-white p-4 text-3xl  rounded-lg">
      Public Repos : {data.public_repos} <br />
      Github Followers : {data.followers} <br />
      Github Following : {data.following} <br />
      <img src={data.avatar_url} alt="github profile" width={150}/>
    </div>
  );
}

export default Github;

export const GithubInfoLoader = async () => {
 const response = await fetch('https://api.github.com/users/Aashish-singh01')
 return response.json()

}

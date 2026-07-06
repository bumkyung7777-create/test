'use client'

import { useRouter } from "next/navigation";


export default function Home() {
  const router = useRouter();


  const handleLogin = () =>{

  }

  return (
    <div>메인페이지.<br></br>
      <button onClick={()=>router.push("/login")}>로그인</button>
    </div>
  );
}

import React, { useState } from 'react'
import Sidebar from '../componaents/Sidebar'
import ChatContainer from '../componaents/ChatContainer'
import RightSidebar from '../componaents/RightSidebar'
import { useContext } from 'react'
import { ChatContext } from '../../context/ChatContext'

const HomePage = () => {

  const { selectedUser } = useContext(ChatContext)

  return (
    <div className='border w-full h-screen sm:px-[20%] sm:py-[10%]'>
      <div className={`backdrop-blur-xl border-2 border-gray-600 rounded-2xl overflow-hidden h-full grid grid-cols-1 relative ${selectedUser ? 'md:grid-cols-[1fr_1.5fr_1fr] xl:grid-cols-[1fr_2fr_1fr]' : 'md:grid-cols-2'}`}>

        <Sidebar />
        <ChatContainer />
        <RightSidebar />

      </div>
    </div>
  )
}

export default HomePage


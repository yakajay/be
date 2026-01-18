import React from 'react'

const urlData = "http://localhost:5011/api/users/getdata"

const UserData = () => {
    const userHandler = async () => {
        try {
            const comingData = await fetch(urlData)
            const newData = await comingData.json()
            console.log(newData);
        } catch (error) {
            console.log(error);
        }
    }
    userHandler()
  return (
    <div>
      
    </div>
  )
}

export default UserData

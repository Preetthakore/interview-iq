import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'
import { useParams } from 'react-router-dom'
import axios from 'axios'
import { ServerUrl } from '../App'
import Step3Report from '../components/Step3Report'

function InterviewReport({report}) {
  const {id} = useParams()
  const [reportData,setReportData] = useState(null)

  useEffect(()=>{
    const fetchReport= async()=>{
      try {
        const result = await axios.get(ServerUrl + `/api/interview/report/${id}`, {withCredentials:true} )
      
        setReportData(result.data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchReport()
  },[])

  if(!reportData){
    return (
     <div className='min-h-screen flex items-center justify-center'>
      <p className='text-gray-500 text-lg'>
        Loading Report.....
      </p>
     </div>

    )
  }

  return <Step3Report report={reportData} />
}

export default InterviewReport
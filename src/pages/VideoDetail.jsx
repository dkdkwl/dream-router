import React, { use } from 'react'
import { useParams } from 'react-router-dom'

export default function VideoDetail() {
    const {videoId} = useParams();
    const params = useParams();
    console.log(videoId);
  return (
    <div>VideoDetail {videoId}</div>
  )
}

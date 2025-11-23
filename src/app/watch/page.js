"use client"

import { useSearchParams } from "next/navigation"
import useYouTubePlayer from "../hooks/useYouTubePlayer"

export default function WatchPage () {
    const searchParams = useSearchParams()
    const {v: video_id} = Object.fromEntries(searchParams)
    const playerElementId = "youtube-player"
    useYouTubePlayer(video_id, playerElementId)
    const url = `https://www.youtube.com/embed/${video_id}`

    return <>
        <h1>Watch this {video_id}</h1>

        <div className="w-full h-full px-5">
            <div id="video-container" className="relative w-full">
                <div className="relative w-full pt-[56.25%] bg-black">
                    <div id={playerElementId} className="absolute top-0 left-0 w-full h-full"/>
                </div>
            </div>
        </div>

    </>
}
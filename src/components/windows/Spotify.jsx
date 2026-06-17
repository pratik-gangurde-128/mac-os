import React from 'react'
import MacWindow from './MacWindow'
import "./spotify.scss"

const Spotify = ({ windowName, setWindowsState }) => {
    return (
        <MacWindow width='25vw'  windowName={windowName} setWindowsState={setWindowsState} >
            <div className="spotify-window">
                <iframe data-testid="embed-iframe" style={{borderRadius: "12px"}} 
                src="https://open.spotify.com/embed/playlist/73ZLdCRTjvJQ4r4fC6V3YC?utm_source=generator&si=f41cfc5734cb48e9"
                 width="100%" height="352" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>
            </div>
        </MacWindow>
    )
}

export default Spotify



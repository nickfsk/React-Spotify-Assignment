import React from 'react'
import './Tracklist.css';
import Track from '../track/Track';


export default function Tracklist({listResults, remove, addTrack, removeTrack}) {
 //console.log("Props" + props.listResults);

  return (
    <div className="TrackList">
    { /* You will add a map method that renders a set of Track components  */ }
    {listResults?.map((track ) =>  //? run only if data is present
      
      <Track
        key = {track.id}
        track = {track}
        remove = {remove}
        addTrack = {addTrack}
        removeTrack = {removeTrack}

      /> 
      
    )}
</div>
  )
}

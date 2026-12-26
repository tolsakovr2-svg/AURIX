import TrackPlayer, { Capability, Event } from 'react-native-track-player';

let ready=false;
export async function setupPlayer(){
  if(ready) return;
  await TrackPlayer.setupPlayer();
  await TrackPlayer.updateOptions({
    capabilities:[Capability.Play,Capability.Pause,Capability.SkipToNext,Capability.SkipToPrevious,Capability.SeekTo],
    compactCapabilities:[Capability.Play,Capability.Pause,Capability.SkipToNext],
    android:{appKilledPlaybackBehavior:'stop-playback-and-remove-notification'}
  });
  ready=true;
}
export async function playPreview(track){
  if(!track.previewUrl) throw new Error('Для этого трека нет доступного превью');
  await setupPlayer();
  await TrackPlayer.reset();
  await TrackPlayer.add({id:String(track.id),url:track.previewUrl,title:track.title,artist:track.artist,artwork:track.artworkUrl||undefined});
  await TrackPlayer.play();
}
export async function pause(){ await TrackPlayer.pause(); }
